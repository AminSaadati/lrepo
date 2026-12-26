import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { FIRM } from '../../../core/data/firm.data';
import { NAV_ITEMS } from '../../../core/data/navigation.data';
import type { NavItem } from '../../../core/models/nav-item.model';
import { IconComponent } from '../icon/icon';
import { LogoComponent } from '../logo/logo';

/** Scroll offset, in pixels, after which the header gets its solid backdrop. */
const SCROLL_THRESHOLD = 24;

/**
 * Site header: thin utility strip, sticky bar with a practices dropdown and a
 * full-height drawer below the large breakpoint.
 */
@Component({
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive, LogoComponent, IconComponent],
  templateUrl: './site-header.html',
  styleUrl: './site-header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteHeaderComponent {
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly closeButton = viewChild<ElementRef<HTMLButtonElement>>('drawerClose');

  /** Navigation model shared with the drawer. */
  protected readonly navItems = NAV_ITEMS;

  /** Contact details for the utility strip and the drawer footer. */
  protected readonly firm = FIRM;

  /** True once the page has scrolled past the threshold. */
  protected readonly scrolled = signal(false);

  /** Path of the open desktop dropdown, or `null`. */
  protected readonly openMenu = signal<string | null>(null);

  /** Whether the mobile drawer is on screen. */
  protected readonly drawerOpen = signal(false);

  /** Path of the expanded group inside the drawer. */
  protected readonly expandedMobile = signal<string | null>(null);

  /** Compact opening-hours summary for the utility strip. */
  protected readonly openingSummary = this.buildOpeningSummary();

  constructor() {
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => this.closeDrawer());

    // Lock background scrolling while the drawer covers the page.
    effect(() => {
      const open = this.drawerOpen();
      this.document.body.style.overflow = open ? 'hidden' : '';
    });

    this.destroyRef.onDestroy(() => {
      this.document.body.style.overflow = '';
    });
  }

  /** Toggles the solid header treatment. */
  @HostListener('window:scroll')
  protected onWindowScroll(): void {
    this.scrolled.set(window.scrollY > SCROLL_THRESHOLD);
  }

  /** Escape closes whichever overlay is open. */
  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.openMenu.set(null);
    this.closeDrawer();
  }

  /** Opens the dropdown when the pointer enters an item that has children. */
  protected onItemEnter(item: NavItem): void {
    if (item.children) {
      this.openMenu.set(item.path);
    }
  }

  /** Closes the dropdown when the pointer leaves the item. */
  protected onItemLeave(item: NavItem): void {
    if (item.children) {
      this.openMenu.set(null);
    }
  }

  /** Click fallback for touch devices. */
  protected toggleMenu(path: string): void {
    this.openMenu.update((current) => (current === path ? null : path));
  }

  /** Hides the desktop dropdown. */
  protected closeMenu(): void {
    this.openMenu.set(null);
  }

  /** Shows the drawer and moves focus to its close button. */
  protected openDrawer(): void {
    this.drawerOpen.set(true);
    // Focus lands after the drawer has been rendered, hence the short delay.
    setTimeout(() => this.closeButton()?.nativeElement.focus(), 60);
  }

  /** Hides the drawer and collapses any expanded group. */
  protected closeDrawer(): void {
    this.drawerOpen.set(false);
    this.expandedMobile.set(null);
  }

  /** Expands one navigation group inside the drawer. */
  protected toggleMobileSection(path: string): void {
    this.expandedMobile.update((current) => (current === path ? null : path));
  }

  private buildOpeningSummary(): string {
    const first = FIRM.hours[0];
    return first ? `${first.days}، ${first.hours}` : '';
  }
}
