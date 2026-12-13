import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NewTemplateComponent } from './new-template.component';

describe('NewTemplateComponent', () => {
  let fixture: ComponentFixture<NewTemplateComponent>;
  let component: NewTemplateComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewTemplateComponent],
      providers: [provideRouter([])],
    }).compileComponents();
    fixture = TestBed.createComponent(NewTemplateComponent);
    component = fixture.componentInstance;
  });

  const text = (testId: string) =>
    (fixture.nativeElement as HTMLElement).querySelector(`[data-testid="${testId}"]`)?.textContent?.trim();

  const click = (testId: string) => {
    (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>(`[data-testid="${testId}"]`)!.click();
    fixture.detectChanges();
  };

  it('@switch: multiple @case share one block', () => {
    for (const nr of [8, 9]) {
      component.randomNumber = nr;
      fixture.detectChanges();
      const img = (fixture.nativeElement as HTMLElement).querySelector<HTMLImageElement>('[data-testid="switch"] img');
      expect(img?.getAttribute('src')).toBe('/new-template/number8.jpg');
    }
  });

  it('@switch: exhaustive @default never', () => {
    component.status = 'closed';
    fixture.detectChanges();
    expect(text('exhaustive')).toBe('🔒 closed');
  });

  describe('template expressions', () => {
    beforeEach(() => fixture.detectChanges());

    it('template literal', () => expect(text('template-literal')).toBe('hello Angular'));
    it('tagged template literal', () => expect(text('tagged-template')).toBe('hello ANGULAR'));
    it('exponentiation', () => expect(text('exponentiation')).toBe('1024'));
    it('in', () => expect(text('in')).toBe('admin'));
    it('regex literal', () => expect(text('regex')).toBe('true'));
    it('spread', () => expect(text('spread')).toBe('❤️ 🥳 🍀 ✨ 🌈 🎉 🚀'));
    it('arrow function', () => expect(text('arrow-fn')).toBe('3'));
    it('instanceof', () => expect(text('instanceof')).toBe('Date'));
    it('optional chaining yields undefined', () => expect(text('optional-chaining')).toBe('undefined'));

    it('assignment operators', () => {
      click('assign');
      expect(text('counter')).toBe('5');
    });

    it('increment', () => {
      click('increment');
      expect(text('counter')).toBe('1');
    });

    it('void', () => {
      click('void');
      expect(component.saved).toBe(true);
    });
  });
});
