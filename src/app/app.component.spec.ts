import {TestBed} from '@angular/core/testing';
import 'zone.js';
import {AppComponent} from './app.component';
import {AppModule} from './app.module';
import {beforeEach, describe, expect, it} from 'vitest';

describe('AppComponent', () => {
    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [
                AppModule,
            ],
            providers: [
                {
                    provide: 'APP_VERSION',
                    useValue: '1.0.0'
                }
            ]
        }).compileComponents();
    });

    it('should create app and render title', () => {
        const fixture = TestBed.createComponent(AppComponent);
        fixture.detectChanges();
        const compiled = fixture.nativeElement;
        expect(compiled.querySelector('span').textContent).toContain('Version: 1.0.0');
    });
});
