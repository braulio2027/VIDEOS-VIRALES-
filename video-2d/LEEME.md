# Video 2D: Cómo organizar tu día en 10 minutos (vertical, unos 58 s)

## Instalar (una sola vez)
Necesitas Node.js y FFmpeg. Dentro de esta carpeta:

    npm install
    npx playwright install chromium

## Renderizar
    npm run render

Sale organizar_tu_dia.mp4.

## Archivos
- full2d.html: escenas, personaje y tiempos de animación
- render.js: dibuja cada fotograma y une el video con la voz
- voz.wav y T.json: voz provisional y tiempos de cada frase

## Para seguir con Claude en local
Pega esto:
"Lee LEEME.md. Falta cambiar voz.wav: suena robótica. Quiero ElevenLabs (mi clave va en la variable de entorno ELEVENLABS_API_KEY) o mi propia grabación.
Al cambiar la voz, actualiza en T.json el inicio y el fin de cada una de las 12 frases. Mantén el estilo 2D, sin 3D."

Nota: full2d.html tiene algunos momentos fijados en segundos dentro de cada escena;
con una voz nueva hay que revisar que sigan coincidiendo.
