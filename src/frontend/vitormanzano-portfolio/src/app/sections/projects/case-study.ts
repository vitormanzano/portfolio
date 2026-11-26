import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { CaseStudy } from '../../data/portfolio.model';
import { Icon } from '../../shared/icon';

@Component({
  selector: 'app-case-study',
  imports: [Icon],
  templateUrl: './case-study.html',
  styleUrl: './case-study.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CaseStudyCard {
  readonly project = input.required<CaseStudy>();
  readonly index = input.required<number>();

  protected readonly number = computed(() => String(this.index() + 1).padStart(2, '0'));
}
