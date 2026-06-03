<template>
  <div class="home">
    <h2>Bienvenido, {{ auth.displayName || 'fisioterapeuta' }}</h2>
    <p>
      Desde aquí puedes gestionar la historia clínica de tus pacientes: datos personales,
      diagnósticos, procedimientos y evoluciones del tratamiento de fisioterapia.
    </p>
    <div class="home__cards">
      <RouterLink :to="{ name: 'patients' }" class="home__card">
        <h3>Pacientes</h3>
        <p>Registrar y consultar fichas de pacientes.</p>
      </RouterLink>
      <RouterLink :to="{ name: 'diagnoses' }" class="home__card">
        <h3>Diagnósticos</h3>
        <p>Documentar hallazgos y patologías por paciente.</p>
      </RouterLink>
      <RouterLink :to="{ name: 'evolutions' }" class="home__card">
        <h3>Evoluciones</h3>
        <p>Anotar el avance de cada sesión de tratamiento.</p>
      </RouterLink>
      <RouterLink :to="{ name: 'procedures' }" class="home__card">
        <h3>Procedimientos</h3>
        <p>Catálogo de técnicas y procedimientos aplicados.</p>
      </RouterLink>
      <RouterLink :to="{ name: 'pathologies' }" class="home__card">
        <h3>Patologías</h3>
        <p>Referencia de patologías asociadas a pacientes.</p>
      </RouterLink>
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { useAuth } from '@/presentation/composables/useAuth'

const auth = useAuth()
</script>

<style scoped>
.home h2 {
  color: #134e4a;
  margin-top: 0;
}

.home > p {
  color: #475569;
  max-width: 640px;
  line-height: 1.6;
}

.home__cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1rem;
  margin-top: 2rem;
}

.home__card {
  display: block;
  padding: 1.25rem;
  background: #fff;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  text-decoration: none;
  color: inherit;
  transition: box-shadow 0.15s, border-color 0.15s;
}

.home__card:hover {
  border-color: #99f6e4;
  box-shadow: 0 8px 24px rgba(15, 118, 110, 0.1);
}

.home__card h3 {
  margin: 0 0 0.5rem;
  color: #0f766e;
  font-size: 1rem;
}

.home__card p {
  margin: 0;
  font-size: 0.875rem;
  color: #64748b;
  line-height: 1.5;
}
</style>
