import { Directive, ElementRef, Input, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true
})
export class HighlightDirective implements OnInit {
  @Input() appHighlight: string | undefined = '';
  @Input() highlightColor: string = '#703BF7';

  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {}

  ngOnInit() {
    if (this.appHighlight) {
      this.renderer.setStyle(
        this.el.nativeElement,
        'background-color',
        this.highlightColor
      );
      this.renderer.setStyle(
        this.el.nativeElement,
        'padding',
        '4px 8px'
      );
      this.renderer.setStyle(
        this.el.nativeElement,
        'border-radius',
        '4px'
      );
    }
  }
}
