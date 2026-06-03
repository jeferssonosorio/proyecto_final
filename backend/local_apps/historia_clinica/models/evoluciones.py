import datetime
from django.db import models
from django_extensions.db.models import TimeStampedModel
from local_apps.historia_clinica.models.procedimiento import Procedimiento
from local_apps.historia_clinica.models.paciente import Paciente
from local_apps.historia_clinica.models.diagnostico import Diagnostico


class Evoluciones(TimeStampedModel):
    descripcion = models.TextField()
    fecha = models.DateField(default=datetime.date.today)
    procedimiento = models.ManyToManyField(Procedimiento)
    paciente = models.ForeignKey(Paciente, on_delete=models.CASCADE)
    diagnostico = models.ForeignKey(Diagnostico, on_delete=models.CASCADE)

    def __str__(self):
        procedimiento = ", ".join(
            str(procedimiento) for procedimiento in self.procedimiento.all()
        )
        return "Paciente: {} | Fecha Diagnostico: {} | Procedimientos: {}".format(
            self.paciente.documento,
            self.diagnostico.fecha,
            procedimiento,
        )
