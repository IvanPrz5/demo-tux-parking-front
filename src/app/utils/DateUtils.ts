export class DateUtils {
  formatDateDiaNumberTime(fechaStr: string) {
    const fecha = new Date(fechaStr);
    const opciones: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    };
    let formato = new Intl.DateTimeFormat('es-ES', opciones).format(fecha);
    formato = formato.charAt(0).toUpperCase() + formato.slice(1);
    const array = [];
    const temp = formato.split(',')
    array[0] = temp[0];
    array[1] = temp[1];
    return array;
  }

  
}
