import {
  Component,
  OnInit,
  ViewChild,
  ViewContainerRef
} from '@angular/core';

import { UserService } from '../../services/user';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-dashboard',
  imports: [CommonModule],
  templateUrl: './user-dashboard.html',
  styleUrls: ['./user-dashboard.css'],
  standalone: true
})
export class UserDashboard implements OnInit {

  users: any[] = [];

  chart: any;

  showModal = false;

  currentPage = 1;

  itemsPerPage = 5;

  @ViewChild('formContainer', { read: ViewContainerRef })
  formContainer!: ViewContainerRef;

  constructor(private userService: UserService) { }

  async ngOnInit() {

    this.userService.users$.subscribe(users => {

      this.users = users;

      setTimeout(() => {
        this.loadChart();
      });
    });

    await this.loadChartJs();
  }

  get paginatedUsers() {

    const start =
      (this.currentPage - 1) * this.itemsPerPage;

    const end =
      start + this.itemsPerPage;

    return this.users.slice(start, end);
  }

  get totalPages() {

    return Math.ceil(
      this.users.length / this.itemsPerPage
    );
  }

  nextPage() {

    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  previousPage() {

    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  async openModal() {

  this.showModal = true;

  setTimeout(async () => {

    if (!this.formContainer) return;

    this.formContainer.clear();

    const component =
      await import('../user-form/user-form');

    const componentRef =
      this.formContainer.createComponent(
        component.UserForm
      );

    componentRef.instance.userAdded.subscribe(
      (user: any) => {

        this.addUser(user);

        this.closeModal();
      }
    );

  });
}

 closeModal() {

  this.showModal = false;

  if (this.formContainer) {
    this.formContainer.clear();
  }
}

  async loadChartJs() {

    await import('chart.js/auto');
  }


  async loadChart() {

    const canvas =
      document.getElementById(
        'roleChart'
      ) as HTMLCanvasElement;

    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    if (!ctx) return;

    const ChartJS =
      await import('chart.js/auto');

    const roles = {
      Admin: 0,
      Editor: 0,
      Viewer: 0
    };

    this.users.forEach(user => {
      roles[user.role as keyof typeof roles]++;
    });

    if (this.chart) {
      this.chart.destroy();
    }

    this.chart = new ChartJS.default(ctx, {

      type: 'pie',

      data: {

        labels: [
          'Admin',
          'Editor',
          'Viewer'
        ],

        datasets: [{

          data: [
            roles.Admin,
            roles.Editor,
            roles.Viewer
          ],

          backgroundColor: [
            '#1c4980',
            '#383838',
            '#6c757d'
          ]
        }]
      },

      options: {

        responsive: true,

        maintainAspectRatio: false
      }
    });
  }

  addUser(user: any) {

    this.userService.addUser(user);

    const totalPages =
      Math.ceil(this.users.length / this.itemsPerPage);

    this.currentPage = totalPages;
  }
}