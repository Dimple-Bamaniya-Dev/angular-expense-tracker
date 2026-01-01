import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Expense {
  title: string;
  amount: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = '';
  amount!: number;
  expenses: Expense[] = [];

  addExpense() {
    if (this.title && this.amount > 0) {
      this.expenses.push({ title: this.title, amount: this.amount });
      this.title = '';
      this.amount = 0;
    }
  }

  deleteExpense(index: number) {
    this.expenses.splice(index, 1);
  }

  getTotal(): number {
    return this.expenses.reduce((sum, e) => sum + e.amount, 0);
  }
}
