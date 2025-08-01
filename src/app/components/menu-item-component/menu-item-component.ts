import { MatListModule } from '@angular/material/list';
import { Component, computed, input, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { MenuItem } from '../custom-sidenav/custom-sidenav';
import { trigger, transition, style, animate } from '@angular/animations'

@Component({
  selector: 'app-menu-item-component',
  standalone: true,
  animations: [
    trigger('expandContractMenu', [
      transition(':enter', [
        style({ opacity: 0, height: '0px' }),
        animate('500ms ease-in-out', style({ opacity: 1, height: '*'}))
      ]),
      transition(':leave', [
        animate('500ms ease-in-out', style({ opacity: 0, height: '0px'}))
      ])
    ])
  ],
  imports:  [MatListModule, MatIconModule, RouterModule, MenuItemComponent],
  templateUrl: './menu-item-component.html',
  styleUrl: './menu-item-component.scss'
})
export class MenuItemComponent {
  item = input.required<MenuItem>();
  collapsed = input(true);
  routeHistory = input('');
  nestedItemOpen = signal(false);
  level = computed(() => this.routeHistory().split('/').length - 1);
  indentation = computed(() => this.collapsed() ? `${(16 + (this.level() * 16))}px` : '16px');
}
