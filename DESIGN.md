# Identidad de Angela Sophia

La portada abre sobre un valle entre montañas. El paisaje y las tres escenas de servicios son imágenes ilustrativas generadas para la web. El retrato de Angela procede de sus materiales originales.

## Marca

El símbolo combina dos hojas abiertas, dos alas pequeñas y un punto central. El original está en `public/logo.svg`. La clase `.symbol` usa una máscara para que el dibujo tome el color del texto. El encabezado y el pie comparten el componente `Logo`.

## Color y composición

La base es papel #f4f2ec con fondos hueso #eceae3. Se usa verde bosque #21473a para titulares, botones y la sección biográfica. El acento es #2f5d4e. Los valores están en `app/globals.css`.

Instrument Sans da forma a titulares y texto de lectura. Instrument Serif en cursiva destaca la segunda parte de cada invitación. La marca usa la variante romana. En escritorio las modalidades y la biografía alternan texto e imagen. En móvil se leen en una columna.

## Movimiento

`components/Journey.tsx` coordina la entrada, la profundidad del paisaje, la aparición de la frase y los recortes de las fotos. Lenis gestiona el desplazamiento suave y los enlaces internos. Con movimiento reducido se usa el desplazamiento nativo, sin transiciones ni escenas fijas.

## Reservas

El encabezado conserva el acceso a WhatsApp durante todo el recorrido. Los enlaces de cada modalidad se definen en `components/sections/Services.tsx` y los mensajes en `lib/config.ts`. La tarifa especial se menciona una vez al final de la página.
