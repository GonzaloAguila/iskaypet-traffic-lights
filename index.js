function trafficLights(road, n) {
    //Setup de variables que vamos a usar depsues.
    let roadArray = road.split('');
    const trafficLights = {};
    const result = [road]; //Empieza con el ROAD y luego se le van a ir agregando ticks.
    
    for (let i = 0; i < roadArray.length; i++) {
        const ch = roadArray[i];
        if (ch === 'G' || ch === 'R') {
            //semaforos empiezan con este formato para mantener el indice que tienen en el road(value) y el countdown.
            trafficLights[i] = { value: ch, countdown: 5 };
        }
    }

    for (let tick = 0; tick < n; tick++) {
        //este for va a recorrer n veces segun el parametro que pasan y va a ir resolviendo la logica de los semaforos.
        for (const key in trafficLights) {
            //primero me traigo el semaforo actual y luego le resto 1. Despues resuelvo con lo que queda 
            //Aca tuve mi primer error bloqueante: hacia el countdown despues de resolver el if y eso siempre me daba un turno atrasado.
            const currentLight = trafficLights[key];
            currentLight.countdown -= 1;
            if (currentLight.countdown === 0) {
                if (currentLight.value === 'G') {
                    //si es verde y llego a 0, cambia a naranja.
                    currentLight.value = 'O';
                    currentLight.countdown = 1;
                } else if (currentLight.value === 'O') {
                    //si es naranja y llego a 0, cambia a rojo.
                    currentLight.value = 'R';
                    currentLight.countdown = 5;
                } else {
                    //si es rojo y llego a 0, cambia a verde.
                    currentLight.value = 'G';
                    currentLight.countdown = 5;
                }
            }
            
            //si el roadArray[key] no es un auto, se actualiza con el valor del semaforo.
            if (roadArray[key] !== 'C') {
                roadArray[key] = currentLight.value;
            }
        }

        //esta logica mueve los autos pero primero copia el array original para no alterarlo.
        const beforeMove = roadArray.slice();
        const nextRoad = beforeMove.map(ch => (ch === 'C' ? '.' : ch));
        
        //esta funcion verifica si la posicion es valida YYYYY si no es un auto (tarde un poco en entender que esto era asi).
        const isFree = (pos) => {
            if (pos < 0 || pos >= nextRoad.length) return true;
            return nextRoad[pos] !== 'C';
        };

        //esta logica me trae las posiciones de los autos para luego moverlos.
        const carPositions = [];
        for (let i = 0; i < beforeMove.length; i++) {
            if (beforeMove[i] === 'C') carPositions.push(i);
        }
        //ordena las posiciones de los autos de mayor a menor, porque hay que resolver de derecha a izq.
        carPositions.sort((a, b) => b - a);

        for (const pos of carPositions) {
            const nextPos = pos + 1;
            const nextElement = beforeMove[nextPos];

            if (nextElement === undefined) continue;

            if (nextElement === '.' && isFree(nextPos)) {
                nextRoad[nextPos] = 'C';
                continue;
            }

            if (trafficLights[nextPos] !== undefined) {
                const lightState = trafficLights[nextPos].value;
                
                if (lightState === 'G' && isFree(nextPos)) {
                    // aca tuve otro bloqueo: verificaba en beforeMove y eso siempre me daba un turno atrasado.
                    const spaceAfterLight = nextRoad[nextPos + 1];
                    if (spaceAfterLight === '.' || spaceAfterLight === undefined) {
                        nextRoad[nextPos] = 'C';
                    } else {
                        if (isFree(pos)) nextRoad[pos] = 'C';
                    }
                } else {
                    if (isFree(pos)) nextRoad[pos] = 'C';
                }
                continue;
            }

            if (nextElement === 'C') {
                if (trafficLights[nextPos] !== undefined && beforeMove[nextPos] === 'C') {
                    if (isFree(pos)) nextRoad[pos] = 'C';
                } else {
                    if (isFree(nextPos)) {
                        nextRoad[nextPos] = 'C';
                    } else if (isFree(pos)) {
                        nextRoad[pos] = 'C';
                    }
                }
                continue;
            }

            if (isFree(pos)) nextRoad[pos] = 'C';
        }

        roadArray = nextRoad;
        
        for (const key in trafficLights) {
            if (roadArray[key] !== 'C') {

                roadArray[key] = trafficLights[key].value;
            }
        }

        //aca vamos pusheando los resultados resueltos.
        result.push(roadArray.join(''));
    }

    return result;
}