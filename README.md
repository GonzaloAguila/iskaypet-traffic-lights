# Traffic Lights Simulator

Aca subo el 3er y ultimo pedido de iskaypet en el challenge para la posicion de frontend: la resolucion al kata [traffic-lights](https://www.codewars.com/kata/5d230e119dd9860028167fa5).

Me costo bastante y, para probar, se lo comparti a 2 compañeros/amigos que son ingenieros y lo resolvieron muchísimo más rápido, ya que detectaron facilmente el patrón a resolver de este algoritmo. Estoy segurísimo que mi solución no es la mejor (ya vi algunas de codewars que son mucho mas eficientes), pero pasa los test de codewars.

El bigO de esta solucion es:

```
O(n × (S + L + C log C))
```

Donde:
- `n` = ticks de simulación (parámetro input)
- `S` = número de semáforos (máximo L)
- `L` = longitud del road (input)
- `C` = número de coches (máximo L)

Último comentario de agradecimiento a ustedes por volver a traerme a resolver este tipo de ejercicios que con tanta IA que hay en nuestras vidas hoy en dia, nos vamos oxidando.