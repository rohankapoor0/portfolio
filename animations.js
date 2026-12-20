/* ==========================================================================
   Portfolio Motion Engine — Lenis + GSAP (ScrollTrigger, DrawSVG, SplitText,
   ScrambleText, CustomEase)
   ========================================================================== */
(function () {
  "use strict";

  if (typeof window === "undefined" || typeof document === "undefined") return;

  const hasGSAP = typeof window.gsap !== "undefined";
  const hasScrollTrigger = typeof window.ScrollTrigger !== "undefined";
  const hasDrawSVG = typeof window.DrawSVGPlugin !== "undefined";
  const hasMotionPath = typeof window.MotionPathPlugin !== "undefined";
  const hasSplitText = typeof window.SplitText !== "undefined";
  const hasScrambleText = typeof window.ScrambleTextPlugin !== "undefined";
  const hasCustomEase = typeof window.CustomEase !== "undefined";
  const hasLenis = typeof window.Lenis !== "undefined";

  if (hasGSAP) {
    const plugins = [];
    if (hasScrollTrigger) plugins.push(window.ScrollTrigger);
    if (hasDrawSVG) plugins.push(window.DrawSVGPlugin);
    if (hasMotionPath) plugins.push(window.MotionPathPlugin);
    if (hasSplitText) plugins.push(window.SplitText);
    if (hasScrambleText) plugins.push(window.ScrambleTextPlugin);
    if (hasCustomEase) plugins.push(window.CustomEase);
    if (plugins.length) window.gsap.registerPlugin(...plugins);
  }

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Lenis Smooth Scrolling (Single Global Instance + GSAP Ticker Sync)
     ------------------------------------------------------------------------ */
  let lenis = null;

  if (hasLenis) {
    lenis = new window.Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1,
      respectReducedMotion: true,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
    });

    window.__lenis = lenis;

    if (hasGSAP && hasScrollTrigger) {
      lenis.on("scroll", window.ScrollTrigger.update);

      const tick = (time) => {
        lenis.raf(time * 1000);
      };
      window.gsap.ticker.add(tick);
      window.gsap.ticker.lagSmoothing(0);

      window.addEventListener("pagehide", () => {
        window.gsap.ticker.remove(tick);
        if (lenis) {
          lenis.destroy();
          lenis = null;
        }
      });
    } else {
      let rafId = null;
      const raf = (time) => {
        if (!lenis) return;
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
      window.addEventListener("pagehide", () => {
        if (rafId) cancelAnimationFrame(rafId);
        if (lenis) {
          lenis.destroy();
          lenis = null;
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. Smooth Anchor Navigation & Active Section Indicator
     ------------------------------------------------------------------------ */
  const HEADER_OFFSET = 88;
  const header = document.querySelector("header");
  const navContainer = document.querySelector("header nav");
  const navLinks = Array.from(document.querySelectorAll("header nav a[href^='#']"));
  let navIndicator = null;
  let lockedNavId = null;
  let lockTimer = null;
  let currentActiveNavId = null;

  if (navContainer) {
    navContainer.style.position = "relative";
    navIndicator = document.createElement("span");
    navIndicator.className = "nav-sliding-indicator";
    navContainer.appendChild(navIndicator);
  }

  const moveNavIndicator = (activeLink) => {
    if (!navIndicator || !navContainer) return;
    if (!activeLink) {
      if (typeof window.gsap !== "undefined") {
        window.gsap.killTweensOf(navIndicator);
        window.gsap.to(navIndicator, { opacity: 0, duration: 0.25 });
      } else {
        navIndicator.style.opacity = "0";
      }
      return;
    }
    const navRect = navContainer.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    const x = linkRect.left - navRect.left;
    const width = linkRect.width;
    if (typeof window.gsap !== "undefined") {
      window.gsap.killTweensOf(navIndicator);
      window.gsap.to(navIndicator, {
        x,
        width,
        opacity: 1,
        duration: 0.35,
        ease: "power3.out",
      });
    } else {
      navIndicator.style.transform = `translateX(${x}px)`;
      navIndicator.style.width = `${width}px`;
      navIndicator.style.opacity = "1";
    }
  };

  const setActiveNavGlobal = (id, force = false) => {
    if (!force && id === currentActiveNavId) return;
    currentActiveNavId = id || null;
    let activeLink = null;
    navLinks.forEach((l) => {
      const match = Boolean(id) && l.dataset.path === id;
      l.classList.toggle("is-active", match);
      if (match) activeLink = l;
    });
    moveNavIndicator(activeLink);
  };

  if (header) {
    header.classList.add("site-header");
    const updateHeaderState = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 16);
    };
    updateHeaderState();
    if (lenis) {
      lenis.on("scroll", updateHeaderState);
    } else {
      window.addEventListener("scroll", updateHeaderState, { passive: true });
    }
  }

  navLinks.forEach((link) => link.classList.add("nav-link-enhanced"));

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (!targetId) return;

      if (targetId === "#") {
        e.preventDefault();
        if (lenis && !prefersReducedMotion) {
          lenis.scrollTo(0, { duration: 1.0 });
        } else {
          window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
        }
        return;
      }

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();
      const clickedNav = navLinks.find((l) => l.getAttribute("href") === targetId);
      if (clickedNav && clickedNav.dataset.path) {
        lockedNavId = clickedNav.dataset.path;
        if (lockTimer) clearTimeout(lockTimer);
        lockTimer = setTimeout(() => {
          lockedNavId = null;
        }, 1400);
        setActiveNavGlobal(lockedNavId);
      }
      if (lenis && !prefersReducedMotion) {
        lenis.scrollTo(targetEl, {
          offset: -HEADER_OFFSET,
          duration: 1.15,
          onComplete: () => {
            lockedNavId = null;
            if (lockTimer) clearTimeout(lockTimer);
          },
        });
      } else {
        const y = targetEl.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
        window.scrollTo({
          top: Math.max(0, y),
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
        lockedNavId = null;
      }

      if (history.pushState) {
        history.pushState(null, "", targetId);
      }
    });
  });

  /* ------------------------------------------------------------------------
     3. Interactive Card Classes (Subtle Hover Polish)
     ------------------------------------------------------------------------ */
  const projectsGrid = document.querySelector("#projects .projects-gallery-track");
  const projectCards = projectsGrid ? Array.from(projectsGrid.children) : [];
  projectCards.forEach((card) => card.classList.add("bento-card"));

  const experienceCards = Array.from(
    document.querySelectorAll("#experience .space-y-6 > div")
  );
  experienceCards.forEach((card) => card.classList.add("bento-card"));

  const stackColumns = Array.from(
    document.querySelectorAll("#stack-architecture .grid > div")
  );
  stackColumns.forEach((col) => {
    col.classList.add("bento-card");
    col.querySelectorAll(".space-y-2 > div").forEach((row) => {
      row.classList.add("skill-row");
    });
  });

  /* ------------------------------------------------------------------------
     4. GSAP Choreographed Animations (Multi-Plugin)
     ------------------------------------------------------------------------ */
  if (!hasGSAP || !hasScrollTrigger) return;

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;

  const editorialEase = hasCustomEase
    ? window.CustomEase.create("editorial", "0.22, 1, 0.36, 1")
    : "power3.out";
  const snapEase = hasCustomEase
    ? window.CustomEase.create("snap", "0.16, 1, 0.3, 1")
    : "power4.out";

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const ctx = gsap.context(() => {
      /* --- A. Navigation Entrance --- */
      if (header) {
        gsap.from(header, {
          y: -14,
          opacity: 0,
          duration: 0.55,
          ease: editorialEase,
          clearProps: "transform,opacity",
        });
      }

      /* --- B. Active Nav Link Tracking (Live Viewport Position) --- */
      const trackedSections = [
        "experience",
        "projects",
        "hackathons",
        "stack-architecture",
        "research-honors",
        "extracurriculars",
        "contact",
      ];
      const updateActiveNavOnScroll = () => {
        if (lockedNavId) {
          setActiveNavGlobal(lockedNavId);
          return;
        }
        const atBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 24;
        if (atBottom) {
          setActiveNavGlobal("contact");
          return;
        }

        let currentId = null;
        for (const id of trackedSections) {
          const el = document.getElementById(id);
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          if (rect.top <= 240) {
            currentId = id;
          }
        }
        setActiveNavGlobal(currentId);
      };

      updateActiveNavOnScroll();
      if (lenis) {
        lenis.on("scroll", updateActiveNavOnScroll);
      } else {
        window.addEventListener("scroll", updateActiveNavOnScroll, { passive: true });
      }
      window.addEventListener("resize", () => {
        const current = navLinks.find((l) => l.classList.contains("is-active"));
        moveNavIndicator(current || null);
      });

      /* --- C. Hero Section Sequence (SplitText + ScrambleText + KPI DrawSVG) --- */
      const heroSection = document.querySelector("main section");
      if (heroSection) {
        const heroTopRow = heroSection.children[0];
        const heroArchTags = heroSection.querySelectorAll(".hidden.sm\\:flex span");
        const heroTitle = heroSection.querySelector("h1");
        const heroLead = heroSection.querySelector("p");
        const heroCtas = heroSection.querySelectorAll(".lg\\:col-span-3 a");

        const heroTl = gsap.timeline({
          defaults: { ease: editorialEase },
        });

        if (heroTopRow) {
          heroTl.from(heroTopRow, {
            y: 12,
            opacity: 0,
            duration: 0.5,
            clearProps: "transform,opacity",
          });
        }

        if (hasScrambleText && heroArchTags.length) {
          heroArchTags.forEach((tag, idx) => {
            const finalText = tag.textContent.trim();
            heroTl.to(
              tag,
              {
                duration: 0.6,
                scrambleText: {
                  text: finalText,
                  chars: "01_[]ABCDEFGHIJKLMNOPQRSTUVWXYZ",
                  speed: 0.5,
                },
              },
              0.15 + idx * 0.08
            );
          });
        }

        if (heroTitle) {
          if (hasSplitText) {
            const splitHero = window.SplitText.create(heroTitle, {
              type: "words",
              mask: "words",
            });
            if (splitHero.masks && splitHero.masks.length) {
              splitHero.masks.forEach((m) => {
                m.style.paddingTop = "0.12em";
                m.style.paddingBottom = "0.12em";
                m.style.marginTop = "-0.12em";
                m.style.marginBottom = "-0.12em";
              });
            }
            heroTl.from(
              splitHero.words,
              {
                yPercent: 110,
                opacity: 0,
                duration: 0.72,
                stagger: 0.055,
                ease: snapEase,
                clearProps: "transform,opacity",
              },
              "-=0.35"
            );
          } else {
            heroTl.from(
              heroTitle,
              {
                y: 22,
                opacity: 0,
                duration: 0.7,
                clearProps: "transform,opacity",
              },
              "-=0.35"
            );
          }
        }

        // Watermelon-inspired Opening Glow Bloom
        const openingGlows = document.querySelectorAll(".hero-blob, #hero-morph-svg");
        if (openingGlows.length) {
          gsap.from(openingGlows, {
            scale: 0.72,
            opacity: 0,
            duration: 1.35,
            stagger: 0.12,
            ease: snapEase,
            clearProps: "transform,opacity",
          });
        }

        if (heroLead) {
          heroTl.from(
            heroLead,
            {
              y: 20,
              opacity: 0,
              filter: "blur(6px)",
              duration: 0.75,
              clearProps: "transform,opacity,filter",
            },
            "-=0.45"
          );
        }

        if (heroCtas.length) {
          heroTl.from(
            heroCtas,
            {
              y: 16,
              opacity: 0,
              filter: "blur(4px)",
              duration: 0.6,
              stagger: 0.09,
              clearProps: "transform,opacity,filter",
            },
            "-=0.45"
          );
        }

        /* --- C2. Watermelon UI Inspired KPI Telemetry Cards --- */
        const kpiCards = Array.from(document.querySelectorAll("#kpi-board .wm-card"));
        if (kpiCards.length) {
          heroTl.from(
            kpiCards,
            {
              y: 22,
              opacity: 0,
              filter: "blur(4px)",
              duration: 0.8,
              stagger: 0.1,
              ease: snapEase,
              clearProps: "transform,opacity,filter",
            },
            "-=0.35"
          );

          kpiCards.forEach((card, i) => {
            // Corner brackets pop in
            const corners = card.querySelectorAll(".wm-corner");
            if (corners.length) {
              heroTl.from(
                corners,
                {
                  scale: 0,
                  opacity: 0,
                  duration: 0.4,
                  stagger: 0.04,
                  ease: "back.out(2)",
                  clearProps: "transform,opacity",
                },
                0.42 + i * 0.09
              );
            }

            // Watermelon CountingNumber quintic-out count-up
            const numEl = card.querySelector(".kpi-number");
            if (numEl) {
              const target = parseFloat(numEl.dataset.target || "0");
              const decimals = parseInt(numEl.dataset.decimals || "0", 10);
              const suffix = numEl.dataset.suffix || "";
              const counter = { val: 0 };

              heroTl.to(
                counter,
                {
                  val: target,
                  duration: 1.5,
                  ease: snapEase,
                  onUpdate: () => {
                    numEl.textContent = counter.val.toFixed(decimals) + suffix;
                  },
                  onComplete: () => {
                    numEl.textContent = target.toFixed(decimals) + suffix;
                  },
                },
                0.45 + i * 0.09
              );
            }

            // ScrambleText on KPI micro-badges
            const badgeEl = card.querySelector(".kpi-scramble");
            if (hasScrambleText && badgeEl) {
              const finalBadge = badgeEl.dataset.scramble || badgeEl.textContent.trim();
              heroTl.to(
                badgeEl,
                {
                  duration: 0.65,
                  scrambleText: {
                    text: finalBadge,
                    chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789[]•%",
                    speed: 0.45,
                  },
                },
                0.45 + i * 0.09
              );

              card.addEventListener("mouseenter", () => {
                gsap.to(badgeEl, {
                  duration: 0.45,
                  overwrite: "auto",
                  scrambleText: {
                    text: finalBadge,
                    chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789[]•%",
                    speed: 0.6,
                  },
                });
              });
            }
          });
        }
      }

      /* --- D. Section Headers Reveal (with SplitText) --- */
      const sectionHeaders = document.querySelectorAll(
        "#experience > div:first-child, #projects > div:first-child, #hackathons > div:first-child, #stack-architecture > div:first-child, #research-honors .lg\\:col-span-7 > div:first-child, #credentials > div:first-child, #extracurriculars > div:first-child"
      );
      sectionHeaders.forEach((head) => {
        const heading = head.querySelector("h2");
        if (hasSplitText && heading) {
          const splitH2 = window.SplitText.create(heading, {
            type: "words",
            mask: "words",
          });
          if (splitH2.masks && splitH2.masks.length) {
            splitH2.masks.forEach((m) => {
              m.style.paddingTop = "0.1em";
              m.style.paddingBottom = "0.1em";
              m.style.marginTop = "-0.1em";
              m.style.marginBottom = "-0.1em";
            });
          }
          gsap.from(splitH2.words, {
            yPercent: 105,
            opacity: 0,
            duration: 0.65,
            stagger: 0.045,
            ease: snapEase,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: head,
              start: "top 88%",
              once: true,
            },
          });
        } else {
          gsap.from(head, {
            y: 22,
            opacity: 0,
            duration: 0.65,
            ease: editorialEase,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: head,
              start: "top 88%",
              once: true,
            },
          });
        }
      });

      /* --- E. Experience Timeline Cards --- */
      if (experienceCards.length) {
        gsap.from(experienceCards, {
          y: 28,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: editorialEase,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#experience .space-y-6",
            start: "top 85%",
            once: true,
          },
        });
      }

      /* --- F. Projects Horizontal Slide Gallery (Scroll-Driven Right -> Left) --- */
      const projectsSection = document.getElementById("projects");
      const galleryViewport = document.querySelector("#projects .projects-gallery-viewport");
      const galleryTrack = document.querySelector("#projects .projects-gallery-track");
      const progressFill = document.querySelector("#projects .projects-progress-fill");
      const projectsCounter = document.getElementById("projects-counter");

      if (projectsSection && galleryViewport && galleryTrack && projectCards.length) {
        const getScrollDistance = () =>
          Math.max(0, galleryTrack.scrollWidth - galleryViewport.clientWidth);

        const totalSlides = projectCards.length;

        const galleryTween = gsap.to(galleryTrack, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: projectsSection,
            start: "top 84px",
            end: () => "+=" + getScrollDistance(),
            pin: true,
            pinSpacing: true,
            refreshPriority: 2,
            scrub: 0.85,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressFill) {
                gsap.set(progressFill, { scaleX: self.progress });
              }
              if (projectsCounter) {
                const idx = Math.min(
                  totalSlides,
                  Math.max(1, Math.round(self.progress * (totalSlides - 1)) + 1)
                );
                projectsCounter.textContent = `${String(idx).padStart(2, "0")} / ${totalSlides}`;
              }
            },
          },
        });

        // Subtle entrance & GSAP SVG choreography on each slide as it enters
        projectCards.forEach((card, idx) => {
          const stConfig =
            idx <= 1
              ? {
                  trigger: projectsSection,
                  start: "top 80%",
                  once: true,
                }
              : {
                  trigger: card,
                  containerAnimation: galleryTween,
                  start: "left 92%",
                  once: true,
                };

          if (idx > 0) {
            gsap.from(card, {
              opacity: 0.35,
              scale: 0.96,
              duration: 0.5,
              ease: "power2.out",
              clearProps: "opacity,transform",
              scrollTrigger: {
                trigger: card,
                containerAnimation: galleryTween,
                start: "left 96%",
                end: "left 65%",
                scrub: true,
              },
            });
          }

          const iconWrap = card.querySelector(".gsap-proj-icon");
          const iconParts = card.querySelectorAll(".gi-part");
          if (iconWrap && iconParts.length) {
            gsap.from(iconParts, {
              scale: 0,
              rotation: -35,
              opacity: 0,
              transformOrigin: "center center",
              duration: 0.65,
              stagger: 0.08,
              ease: "back.out(1.7)",
              clearProps: "transform,opacity",
              scrollTrigger: stConfig,
            });

            // Gentle ambient breathing/tilt per icon
            gsap.to(iconWrap, {
              y: -3,
              rotation: idx % 2 === 0 ? 5 : -5,
              duration: 2.8 + (idx % 3) * 0.5,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              delay: idx * 0.1,
            });

            // Interactive hover bloom/spin
            card.addEventListener("mouseenter", () => {
              gsap.to(iconWrap, {
                scale: 1.14,
                rotation: idx % 2 === 0 ? 22 : -22,
                duration: 0.45,
                overwrite: "auto",
                ease: "back.out(1.8)",
              });
            });
            card.addEventListener("mouseleave", () => {
              gsap.to(iconWrap, {
                scale: 1,
                rotation: 0,
                duration: 0.5,
                overwrite: "auto",
                ease: "power3.out",
              });
            });
          }
        });
      }

      /* --- F2. Hackathons Cards --- */
      const hackCards = document.querySelectorAll("#hackathons .hack-card");
      if (hackCards.length) {
        gsap.from(hackCards, {
          y: 26,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: editorialEase,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#hackathons",
            start: "top 85%",
            once: true,
          },
        });
      }

      /* --- G. Stack & Architecture Columns --- */
      if (stackColumns.length) {
        gsap.from(stackColumns, {
          y: 26,
          opacity: 0,
          duration: 0.65,
          stagger: 0.09,
          ease: editorialEase,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#stack-architecture .grid",
            start: "top 85%",
            once: true,
          },
        });
      }

      /* --- H. Research, Honors & Credentials --- */
      const honorCards = document.querySelectorAll(
        "#research-honors .lg\\:col-span-7 .space-y-4 > div"
      );
      if (honorCards.length) {
        gsap.from(honorCards, {
          y: 22,
          opacity: 0,
          duration: 0.6,
          stagger: 0.09,
          ease: editorialEase,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#research-honors .lg\\:col-span-7 .space-y-4",
            start: "top 86%",
            once: true,
          },
        });
      }

      const credentialCards = document.querySelectorAll(
        "#credentials > div:not(:first-child)"
      );
      if (credentialCards.length) {
        gsap.from(credentialCards, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: editorialEase,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#credentials",
            start: "top 84%",
            once: true,
          },
        });
      }

      /* --- H2. Extra Curriculars Cards & Emphasized Numbers --- */
      const ecCards = document.querySelectorAll("#extracurriculars .ec-card");
      if (ecCards.length) {
        gsap.from(ecCards, {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: editorialEase,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#extracurriculars",
            start: "top 85%",
            once: true,
          },
        });
      }

      const ecStats = document.querySelectorAll("#extracurriculars .ec-stat");
      if (ecStats.length) {
        gsap.from(ecStats, {
          y: 12,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: snapEase,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#extracurriculars",
            start: "top 82%",
            once: true,
          },
        });
      }

      /* --- I. Contact & Footer --- */
      const contactBox = document.querySelector("#contact > div");
      if (contactBox) {
        gsap.from(contactBox, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: editorialEase,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#contact",
            start: "top 86%",
            once: true,
          },
        });
      }

      const footer = document.querySelector("footer");
      if (footer) {
        gsap.from(footer, {
          y: 16,
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: footer,
            start: "top 95%",
            once: true,
          },
        });
      }

      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });

    return () => ctx.revert();
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      ScrollTrigger.refresh();
    });
  }
})();
