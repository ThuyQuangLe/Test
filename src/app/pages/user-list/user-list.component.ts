import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../core/services/user.service';
import { User } from '../../core/models/user';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent implements OnInit {
  users: User[] = [];
  isEditing = false;
  editingUser: User | null = null;
  newUser: Omit<User, 'id'> = { name: '', email: '', phone: '' };
  searchTerm: string = '';
  newUserErrors: { [key: string]: string } = {};
  editingErrors: { [key: string]: string } = {};

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.userService.users$.subscribe(users => {
      this.users = users;
    });
  }

  get filteredUsers(): User[] {
    if (!this.searchTerm) {
      return this.users;
    }
    return this.users.filter(user =>
      user.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      user.phone.includes(this.searchTerm)
    );
  }

  addUser(): void {
    if (this.newUser.name && this.newUser.email && this.newUser.phone) {
      this.userService.addUser(this.newUser);
      this.newUser = { name: '', email: '', phone: '' };
    }
  }

  editUser(user: User): void {
    this.isEditing = true;
    this.editingUser = { ...user };
  }

  saveEdit(): void {
    if (this.editingUser) {
      this.userService.updateUser(this.editingUser);
      this.cancelEdit();
    }
  }

  cancelEdit(): void {
    this.isEditing = false;
    this.editingUser = null;
  }

  deleteUser(id: number): void {
    if (confirm('Bạn có chắc muốn xóa người dùng này?')) {
      this.userService.deleteUser(id);
    }
  }
}
