import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject, signal, viewChild } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ChatDemo } from '../chat-demo';
import { CHANNEL_DEMO, GUIDES, MESHCORE_URL, REPO_URL, VERSE_DEMO } from '../content';
import { Icon } from '../icon';

@Component({
  selector: 'app-home-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ChatDemo, Icon, RouterLink],
  templateUrl: './home-page.html',
})
export class HomePage {
  protected readonly meshcore = MESHCORE_URL;
  protected readonly repo = REPO_URL;
  protected readonly guides = GUIDES;
  protected readonly channel = CHANNEL_DEMO;
  protected readonly verse = VERSE_DEMO;

  protected readonly paths = [
    {
      link: '/alerts',
      icon: 'weather',
      kicker: 'What gets posted',
      title: 'The alerts',
      body: 'What a post looks like, which counties, a filter by severity or event, a weekly test, and Public or a test channel.',
    },
    {
      link: '/commands',
      icon: 'chat',
      kicker: 'By direct message',
      title: 'Commands',
      body: 'The weather, a 5-day forecast and Bible verses for anyone, and alert, testalert, advert, status, internet, shutdown and help for admins.',
    },
    {
      link: '/security',
      icon: 'shield',
      kicker: 'Built for a shared channel',
      title: 'Security',
      body: 'Admins chosen only on the node, little for anyone else, limits on how often, and records that stay on the node.',
    },
    {
      link: '/setup',
      icon: 'terminal',
      kicker: 'Run your own node',
      title: 'Set up a node',
      body: 'A Linux computer and a MeshCore radio on USB. One command installs it, and another checks it.',
    },
    {
      link: '/abi',
      icon: 'radio',
      kicker: 'In use in Abilene, Texas',
      title: 'The Abilene node',
      body: 'abi-contingency on the Abilene mesh: how to reach it, the alerts it posts for the Big Country, the weather and Bible verses by message, and check-ins.',
    },
  ];

  // The page's sections, one slide each, in the template's order.
  protected readonly slides = [
    { id: 'overview', label: 'Overview' },
    { id: 'how', label: 'How it works' },
    { id: 'comfort', label: 'Comfort' },
    { id: 'explore', label: 'Explore' },
    { id: 'docs', label: 'Docs' },
  ];
  protected readonly active = signal(0);

  private readonly carousel = viewChild.required<ElementRef<HTMLElement>>('carousel');
  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');
  private settle?: ReturnType<typeof setTimeout>;

  constructor() {
    const route = inject(ActivatedRoute);
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      const track = this.track().nativeElement;
      // The track is as tall as the slide that's showing, which a narrower window makes taller.
      let width = track.clientWidth;
      const sizes = new ResizeObserver(() => {
        if (track.clientWidth !== width) {
          width = track.clientWidth;
          this.show('instant');
        }
        this.fit();
      });
      sizes.observe(track);
      for (const slide of Array.from(track.children)) sizes.observe(slide);

      // Links such as /#comfort open that slide.
      const fragments = route.fragment.subscribe((fragment) => {
        const i = this.slides.findIndex((s) => s.id === fragment);
        if (i < 0) return;
        // At once: a smooth scroll of the page and one of the track would stop each other.
        this.active.set(i);
        this.show('instant');
        this.fit();
        this.carousel().nativeElement.scrollIntoView({ behavior: 'instant' });
      });
      destroy.onDestroy(() => {
        sizes.disconnect();
        fragments.unsubscribe();
        clearTimeout(this.settle);
      });
    });
  }

  protected go(i: number): void {
    if (i < 0 || i >= this.slides.length) return;
    this.active.set(i);
    this.show(matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth');
    this.fit();
  }

  // After a swipe, once the track stops moving.
  protected onScroll(): void {
    clearTimeout(this.settle);
    this.settle = setTimeout(() => {
      const track = this.track().nativeElement;
      this.active.set(Math.round(track.scrollLeft / track.clientWidth));
      this.fit();
    }, 120);
  }

  protected onKey(e: KeyboardEvent): void {
    const last = this.slides.length - 1;
    const to = { ArrowLeft: this.active() - 1, ArrowRight: this.active() + 1, Home: 0, End: last }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    this.go(Math.max(0, Math.min(last, to)));
    document.getElementById('tab-' + this.slides[this.active()].id)?.focus();
  }

  private show(behavior: ScrollBehavior): void {
    const track = this.track().nativeElement;
    track.scrollTo({ left: this.active() * track.clientWidth, behavior });
  }

  private fit(): void {
    const track = this.track().nativeElement;
    track.style.height = `${(track.children[this.active()] as HTMLElement).offsetHeight}px`;
  }
}
