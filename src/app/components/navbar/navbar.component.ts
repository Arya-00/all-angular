import { Component, inject, Renderer2, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
    selector: 'navbar',
    imports: [MatButtonModule, MatIconModule],
    templateUrl: './navbar.component.html',
    styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
    renderer = inject(Renderer2);

    theme = signal('light_mode');

    changeTheme() {
        this.theme.set(this.theme() === 'light_mode' ? 'dark_mode' : 'light_mode');
        if (this.theme() === 'dark_mode') {
            this.renderer.addClass(document.body, 'dark-theme');
        } else {
            this.renderer.removeClass(document.body, 'dark-theme');
        }
    }
}
