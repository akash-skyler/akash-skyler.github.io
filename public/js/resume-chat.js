
(function () {
  "use strict";

  var chunks = [];
  var loading = null;
  var timer = null;

  var fallback =
    "For other enquiries, please feel free to contact me, Reach Akash at akash.mahe21@gmail.com, +91 88672 16533, or LinkedIn: akashmahe.";

  var notSpecified =
    "This detail isn't specified in my resume. For more information, please contact me directly.";

  // --------------------------------------------------
  // 1. CURATED HR-READY ANSWERS
  // --------------------------------------------------

  var predefinedAnswers = {
    redis:
      "I designed and implemented a Redis-based job queue for enterprise data processing at GE Healthcare. It handled millions of project and item records with configurable parallel job limits, individual job failure isolation, priority handling, lifecycle tracking (Scheduled → Processing → Executed), and automatic cleanup. This strengthened the reliability and scalability of data-processing workflows.",

    rag:
      "Yes. I developed a Retrieval-Augmented Generation (RAG) chatbot backend using Python and FastAPI. I worked on prompt engineering and contextual information retrieval to generate relevant responses from enterprise information.",

    mcp:
      "MCP (Model Context Protocol) is an open standard that allows AI assistants to connect with external tools, data sources and development environments through a consistent interface. I have hands-on experience implementing MCP integrations with VS Code and Kiro, enabling AI coding assistants to access structured project context and relevant tools. This makes AI-assisted development more context-aware and efficient.",

    dubai:
      "Yes. I am open to relocating to Dubai and across the UAE for the right opportunity. I am particularly interested in Python Backend Developer and AI Engineer roles where I can contribute my experience in Python, FastAPI, Redis and AI-driven backend development.",

    certifications:
      "I hold the Gemini Certified Student (K12) certification from Google for Education, focused on Generative AI.",

    contact:
      "You can reach me directly at akash.mahe21@gmail.com or +91 88672 16533. You can also connect with me on LinkedIn: linkedin.com/in/akashmahe."
  };

  // --------------------------------------------------
  // 2. TEXT PROCESSING
  // --------------------------------------------------

  var stopWords = (
    "a an the is are was were be been being do does did have has had " +
    "can could would should will may might must what when where why who " +
    "which how i me my you your we our it this that to of for in on at " +
    "with about and or as from by tell explain describe please"
  ).split(/\s+/);

  var stopSet = {};

  stopWords.forEach(function (word) {
    stopSet[word] = true;
  });

  var resumeTopics = (
    "resume cv experience work career job role company employer tcs " +
    "ge healthcare python backend developer engineer fastapi api " +
    "redis queue rag genai generative ai chatbot mcp kiro vscode " +
    "copilot claude automation aws vodafone etl pandas sql database " +
    "project education degree mca bca certification award achievement " +
    "skill technology skills stack dubai uae relocation relocate " +
    "bengaluru bangalore india location available contact email phone " +
    "linkedin salary compensation notice period joining " +
    "framework programming language architecture development "
  ).split(/\s+/);

  var topicSet = {};

  resumeTopics.forEach(function (word) {
    topicSet[word] = true;
  });

  function tokenize(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/[^a-z0-9+#.]/g, " ")
      .split(/\s+/)
      .filter(function (word) {
        return word.length > 1 && !stopSet[word];
      });
  }

  // --------------------------------------------------
  // 3. IDENTIFY COMMON QUESTION INTENTS
  // --------------------------------------------------

  function getPredefinedAnswer(query) {
    var text = String(query || "").toLowerCase();
    var words = tokenize(text);

    var wordSet = {};

    words.forEach(function (word) {
      wordSet[word] = true;
    });

    function hasAny(list) {
      return list.some(function (word) {
        return !!wordSet[word];
      });
    }

    // Redis questions
    if (
      hasAny(["redis"]) ||
      (hasAny(["queue"]) && hasAny(["job", "jobs"]))
    ) {
      return {
        key: "redis",
        text: predefinedAnswers.redis
      };
    }

    // RAG questions
    if (
      hasAny(["rag"]) ||
      text.indexOf("retrieval augmented generation") !== -1
    ) {
      return {
        key: "rag",
        text: predefinedAnswers.rag
      };
    }

    // MCP questions
    if (
      hasAny(["mcp"]) ||
      text.indexOf("model context protocol") !== -1
    ) {
      return {
        key: "mcp",
        text: predefinedAnswers.mcp
      };
    }

    // Dubai / UAE relocation questions
    if (
      hasAny(["dubai", "uae"]) ||
      (hasAny(["relocate", "relocation"]) &&
       hasAny(["location", "available", "move"]))
    ) {
      return {
        key: "dubai",
        text: predefinedAnswers.dubai
      };
    }

        // Certification questions
    if (
      hasAny(["certification", "certifications", "certificate", "certificates", "credential", "credentials"])
    ) {
      return {
        key: "certifications",
        text: predefinedAnswers.certifications
      };
    }

    // Contact questions
    if (
      hasAny(["contact", "email", "phone", "linkedin"]) ||
      text.indexOf("reach you") !== -1
    ) {
      return {
        key: "contact",
        text: predefinedAnswers.contact
      };
    }

    return null;
  }

  // --------------------------------------------------
  // 4. LOAD THE GENERATED RESUME INDEX
  // --------------------------------------------------

  function loadIndex() {
    if (loading) return loading;

    var paths = [
      "public/data/resume-index.json",
      "/data/resume-index.json"
    ];

    function tryPath(position) {
      if (position >= paths.length) {
        return Promise.reject(
          new Error("Could not load the resume search index.")
        );
      }

      return fetch(paths[position], { cache: "no-store" })
        .then(function (response) {
          if (!response.ok) {
            throw new Error("Index not found");
          }

          return response.json();
        })
        .catch(function () {
          return tryPath(position + 1);
        });
    }

    loading = tryPath(0).then(function (data) {
      if (
        !data ||
        !Array.isArray(data.chunks) ||
        !data.chunks.length
      ) {
        throw new Error(
          "The resume index contains no searchable chunks."
        );
      }

      chunks = data.chunks.map(function (chunk) {
        var text = String(chunk.text || "");
        var tokens = tokenize(text);
        var frequencies = {};

        tokens.forEach(function (word) {
          frequencies[word] = (frequencies[word] || 0) + 1;
        });

        return {
          id: chunk.id,
          section: chunk.section || "Resume",
          text: text,
          tokens: tokens,
          frequencies: frequencies,
          length: tokens.length
        };
      });

      return chunks;
    });

    return loading;
  }

  // --------------------------------------------------
  // 5. BM25 RESUME SEARCH
  // --------------------------------------------------

  function search(query) {
    var terms = tokenize(query);

    if (!terms.length) return [];

    var totalDocuments = chunks.length;

    var averageLength = chunks.reduce(function (sum, chunk) {
      return sum + chunk.length;
    }, 0) / Math.max(totalDocuments, 1);

    var k1 = 1.5;
    var b = 0.75;

    var sectionWeights = {
      "General": 0.15,
      "Professional Summary": 0.85,
      "Technical Skills": 0.65,
      "Professional Experience": 1.8,
      "Projects": 1.3,
      "Awards And Recognition": 1.2,
      "Certifications": 1.1,
      "Education": 1.2
    };

    var results = chunks.map(function (chunk) {
      var score = 0;

      terms.forEach(function (term) {
        var frequency = chunk.frequencies[term] || 0;

        if (!frequency) return;

        var documentFrequency = chunks.filter(function (item) {
          return item.frequencies[term] > 0;
        }).length;

        var idf = Math.log(
          1 + (
            totalDocuments - documentFrequency + 0.5
          ) / (
            documentFrequency + 0.5
          )
        );

        var denominator =
          frequency + k1 * (
            1 - b + b * chunk.length / Math.max(averageLength, 1)
          );

        score += idf * (
          frequency * (k1 + 1) / denominator
        );
      });

      score *= sectionWeights[chunk.section] || 1;

      return {
        chunk: chunk,
        score: score
      };
    });

    return results
      .filter(function (item) {
        return item.score > 0;
      })
      .sort(function (a, b) {
        return b.score - a.score;
      })
      .slice(0, 3);
  }

  // --------------------------------------------------
  // 6. DETECT RESUME-RELATED QUESTIONS
  // --------------------------------------------------

  function isResumeQuestion(query) {
    var words = tokenize(query);

    return words.some(function (word) {
      return !!topicSet[word];
    });
  }

  // --------------------------------------------------
  // 7. ANSWER TYPING ANIMATION
  // --------------------------------------------------

  function showAnswer(text) {
    var answer = document.getElementById("ans");
    var sources = document.getElementById("src");

    if (!answer || !sources) return;

    clearInterval(timer);

    answer.textContent = "";

    var position = 0;

    timer = setInterval(function () {
      answer.textContent = text.slice(0, ++position);

      if (position >= text.length) {
        clearInterval(timer);
      }
    }, 16);
  }

  // --------------------------------------------------
  // 8. SOURCE RELEVANCE BARS
  // --------------------------------------------------

  function renderSources(results) {
    var sources = document.getElementById("src");

    if (!sources) return;

    sources.innerHTML = "";

    if (!results.length) return;

    var highest = results[0].score;

    results.forEach(function (result) {
      var percentage = Math.min(
        0.98,
        Math.max(0.1, result.score / highest)
      );

      var item = document.createElement("div");
      var score = document.createElement("span");
      var bar = document.createElement("s");

      score.textContent = percentage.toFixed(2);
      bar.style.width = "0";

      item.appendChild(score);
      item.appendChild(bar);

      sources.appendChild(item);

      setTimeout(function () {
        bar.style.width = (percentage * 100) + "%";
      }, 50);
    });
  }

  // --------------------------------------------------
  // 9. MAIN QUESTION HANDLER
  // --------------------------------------------------

  function ask(question) {
    var query = String(question || "").trim();

    if (!query) return;

    if (typeof pulse !== "undefined") {
      pulse = 1;
    }

    var answer = document.getElementById("ans");
    var sources = document.getElementById("src");

    if (!answer || !sources) return;

    clearInterval(timer);

    answer.textContent = "Searching my resume...";
    sources.innerHTML = "";

    // First check whether this is a common question.
    // Curated answers take priority over raw resume chunks.

    var predefined = getPredefinedAnswer(query);

    if (predefined) {
      showAnswer(predefined.text);

      // Retrieve matching resume sources in the background.
      // This preserves the existing relevance bars without
      // allowing resume chunks to overwrite the curated answer.

            loadIndex()
        .then(function () {
          var results;

          if (predefined.key === "certifications") {
            results = chunks
              .filter(function (chunk) {
                return chunk.section === "Certifications";
              })
              .map(function (chunk, index) {
                return {
                  chunk: chunk,
                  score: 1 / (index + 1)
                };
              });
          } else {
            results = search(query);
          }

          renderSources(results);
        })
        .catch(function (error) {
          console.error("Resume source retrieval failed:", error);
        });

      return;
    }

    // Questions outside the curated set use resume retrieval.

    loadIndex()
      .then(function () {

        // Handle education questions before BM25 retrieval.
        var normalizedQuery = query.toLowerCase();

        var asksEducation =
          /\b(education|educational|college|degree|qualification|qualifications|academic|studied|study|university|graduation|bachelor|master|mca|bca)\b/.test(normalizedQuery);

        var asksCertification =
          /\b(certification|certifications|certificate|certificates|credential)\b/.test(normalizedQuery);

                if (asksEducation && !asksCertification) {
                  var educationResults = chunks
                    .filter(function (chunk) {
                      return chunk.section === "Education";
                    })
                    .map(function (chunk, index) {
                      return {
                        chunk: chunk,
                        score: 1 / (index + 1)
                      };
                    });

                  renderSources(educationResults);

          showAnswer(
            "Education: MCA (pursuing) at KSOU Mysore. BCA with 86.2% from Karnataka University."
          );
          return;
        }

        var results = search(query);

        if (!results.length) {
          showAnswer(
            isResumeQuestion(query) ? notSpecified : fallback
          );

          return;
        }

        renderSources(results);

        var best = results[0].chunk;
        var answerText = best.text;

        // Complete a sentence split across adjacent
        // professional-experience chunks.

        var currentNumber = parseInt(
          best.id.replace("chunk-", ""),
          10
        );

        if (best.section === "Professional Experience") {
          var next = chunks.find(function (item) {
            return item.id === "chunk-" + (currentNumber + 1);
          });

          var previous = chunks.find(function (item) {
            return item.id === "chunk-" + (currentNumber - 1);
          });

          if (
            previous &&
            previous.section === best.section &&
            /^[a-z]/.test(best.text.trim())
          ) {
            answerText = previous.text + " " + answerText;
          } else if (
            next &&
            next.section === best.section &&
            !/[.!?]$/.test(best.text.trim()) &&
            /^[a-z]/.test(next.text.trim())
          ) {
            var continuation = next.text.trim();
            var end = continuation.indexOf(".");

            if (end !== -1) {
              answerText += " " + continuation.slice(0, end + 1);
            }
          }
        }

        showAnswer(answerText);
      })
      .catch(function (error) {
        console.error("Resume search failed:", error);

        showAnswer(
          "My resume search is temporarily unavailable. " +
          "Please contact me directly using the contact details on this page."
        );
      });
  }

  // --------------------------------------------------
  // 10. DEFAULT QUESTION CHIPS
  // --------------------------------------------------

  var defaultQuestions = [
    "What did you build with Redis?",
    "Do you have RAG experience?",
    "What is MCP?",
    "Can you relocate to Dubai?",
    "How do I contact you?"
  ];

  var chips = document.getElementById("chips");
  var input = document.getElementById("qi");
  var form = document.getElementById("q");

  if (chips && input) {
    defaultQuestions.forEach(function (question) {
      var button = Array.from(chips.querySelectorAll("button"))
        .find(function (item) {
          return item.textContent.trim() === question;
        });

      // Create the button only if it is not already in HTML.
      if (!button) {
        button = document.createElement("button");
        button.type = "button";
        button.textContent = question;
        chips.appendChild(button);
      }

      // Clicking a default question immediately retrieves its answer.
      button.onclick = function () {
        input.value = question;
        ask(question);
      };
    });
  }

  // --------------------------------------------------
  // 11. QUESTION FORM
  // --------------------------------------------------

  if (form && input) {
    form.onsubmit = function (event) {
      event.preventDefault();

      var question = input.value.trim();

      if (question) {
        ask(question);
      }
    };
  }

  // Preload the resume index for faster first retrieval.

  loadIndex().catch(function (error) {
    console.error("Resume index loading failed:", error);
  });

})();
