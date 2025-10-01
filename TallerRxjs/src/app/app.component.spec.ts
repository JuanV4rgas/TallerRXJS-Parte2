<div class="container py-4">
  <h1 class="mb-4">{{ title }}</h1>

  <!-- 🔎 Barra de búsqueda (sin botones de navegación) -->
  <form class="row g-2 mb-3" (ngSubmit)="searchUser()">
    <div class="col-sm-6">
      <input class="form-control"
             type="text"
             [(ngModel)]="searchUsername"
             name="searchUsername"
             placeholder="Buscar por username (ej: atuny0)">
    </div>
    <div class="col-auto">
      <button class="btn btn-primary" type="submit">
        <i class="bi bi-search"></i> Buscar
      </button>
    </div>
  </form>

  <!-- Estado -->
  <div *ngIf="loading" class="alert alert-info py-2">Cargando...</div>
  <div *ngIf="!loading && errorMsg" class="alert alert-danger py-2">{{ errorMsg }}</div>

  <!-- Sección 2: Datos de usuario -->
  <app-user-card [user]="user"></app-user-card>

  <!-- Sección 3: Posts + comentarios -->
  <app-posts-list [posts]="posts"></app-posts-list>
</div>
