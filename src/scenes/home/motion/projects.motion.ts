import { gsap, ScrollTrigger } from "@/lib/gsapConfig";
export function setupProjectDeck(root: HTMLElement) {
  const deck = root.querySelector<HTMLElement>("[data-project-deck]");
  if (!deck) return () => {};
  const panels = Array.from(deck.querySelectorAll<HTMLElement>("[data-project-panel]"));
  let context: gsap.Context | undefined;
  let previousSize = "";
  let timer: ReturnType<typeof setTimeout> | undefined;
  const update = () => {
    const heights = panels.map(panel => panel.offsetHeight);
    const signature = `${window.innerHeight}:${heights.join(",")}`;
    if (signature === previousSize) return;
    previousSize = signature;
    context?.revert();
    deck.removeAttribute("data-stacked");
    if (heights.every(height => height < window.innerHeight - 180)) {
      deck.dataset.stacked = "true";
      context = gsap.context(() => {
        panels.slice(0, -1).forEach((panel, index) => {
          gsap.to(panel, { scale: 1 - (panels.length - index - 1) * .035, ease: "none", scrollTrigger: { id: `project-layer-${index}`, trigger: panels[index + 1], start: "top 85%", end: `top ${130 + index * 18}px`, scrub: .7, invalidateOnRefresh: true } });
        });
      }, deck);
    }
    ScrollTrigger.refresh();
  };
  const scheduleUpdate = () => { clearTimeout(timer); timer = setTimeout(update, 120); };
  const observer = new ResizeObserver(scheduleUpdate);
  panels.forEach(panel => observer.observe(panel));
  window.addEventListener("resize", scheduleUpdate);
  update();
  return () => {
    clearTimeout(timer);
    observer.disconnect();
    window.removeEventListener("resize", scheduleUpdate);
    context?.revert();
    deck.removeAttribute("data-stacked");
  };
}
