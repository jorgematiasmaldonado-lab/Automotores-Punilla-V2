# Automotores Punilla - Control de flota

Dashboard web para el control diario de la flota (móviles 445, 481, 482, 483, 484 y 485).

## Qué hace
- **Cargar controles del día:** se pega el mensaje de WhatsApp, la app lo interpreta, muestra una vista previa con avisos (km raro, campos vacíos, duplicados) y recién después guarda.
- **Importar el historial** desde el Excel y **descargarlo** con el mismo formato.
- Indicadores, gráficos, filtros e historial de novedades.
- **Informe formal** para jefatura (última semana, mes o año; un móvil o toda la flota), listo para imprimir o guardar como PDF.
- **Modo local** (datos solo en el navegador) o **modo nube** con Firebase, para ver y cargar los mismos datos desde el celular y la PC, con inicio de sesión. Guía: [SETUP_FIREBASE.md](SETUP_FIREBASE.md).

Los datos reales no se suben al repositorio (ver `.gitignore`).

Desarrollado por Maldonado Jorge Matias - Email: Jorgematiasmaldonado@gmail.com

© 2026 Maldonado Jorge Matias. Todos los derechos reservados (ver LICENSE).
