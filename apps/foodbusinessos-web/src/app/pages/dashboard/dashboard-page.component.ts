import {CommonModule} from '@angular/common';
import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {
    FbEmptyStateComponent,
    FbErrorStateComponent,
    FbKpiCardComponent,
    FbLoadingComponent,
    FbPageComponent,
    FbPageHeaderComponent
} from '@foodbusinessos/shared/ui';
import {TranslocoPipe} from '@jsverse/transloco';

interface DashboardKpi {
    labelKey: string;
    value: string;
    trendKey: string;
    icon: string;
}

@Component({
    selector: 'fb-dashboard-page',
    standalone: true,
    imports: [CommonModule, TranslocoPipe, FbEmptyStateComponent, FbErrorStateComponent, FbKpiCardComponent,
        FbLoadingComponent, FbPageComponent, FbPageHeaderComponent],
    template: `
        <fb-page>
            <fb-page-header
                    [title]="'dashboard.title' | transloco"
                    [description]="'dashboard.description' | transloco"
            />

            @if (loading()) {
                <fb-loading/>
            }

            @if (error()) {
                <fb-error-state/>
            }

            @if (!loading() && !error() && kpis.length === 0) {
                <fb-empty-state/>
            }

            @if (!loading() && !error() && kpis.length) {
                <section class="dashboard-grid">
                    @for (kpi of kpis; track kpi.labelKey) {
                        <fb-kpi-card
                                [label]="kpi.labelKey | transloco"
                                [value]="kpi.value"
                                [trend]="kpi.trendKey | transloco"
                                [icon]="kpi.icon"
                        />
                    }
                </section>
            }
        </fb-page>
    `,
    styleUrl: './dashboard-page.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardPageComponent {
    readonly loading = signal(false);
    readonly error = signal(false);
    readonly kpis: readonly DashboardKpi[] = [
        {
            labelKey: 'dashboard.kpis.salesToday',
            value: '1,284',
            trendKey: 'dashboard.trends.up',
            icon: 'pi pi-chart-line'
        },
        {
            labelKey: 'dashboard.kpis.revenueToday',
            value: '$42.8K',
            trendKey: 'dashboard.trends.up',
            icon: 'pi pi-wallet'
        },
        {
            labelKey: 'dashboard.kpis.ordersToday',
            value: '326',
            trendKey: 'dashboard.trends.stable',
            icon: 'pi pi-shopping-cart'
        },
        {
            labelKey: 'dashboard.kpis.inventoryAlerts',
            value: '18',
            trendKey: 'dashboard.trends.review',
            icon: 'pi pi-box'
        },
        {
            labelKey: 'dashboard.kpis.foodCost',
            value: '28.4%',
            trendKey: 'dashboard.trends.down',
            icon: 'pi pi-calculator'
        },
        {
            labelKey: 'dashboard.kpis.activeCustomers',
            value: '8,912',
            trendKey: 'dashboard.trends.up',
            icon: 'pi pi-users'
        },
    ];
}
