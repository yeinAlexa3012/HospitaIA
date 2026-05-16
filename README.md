<h1>Hospital IA</h1>

<p>
Sistema inteligente de análisis de riesgo de reingreso hospitalario basado en inteligencia artificial.  
El sistema permite que un doctor registre datos de un paciente y una IA determine su nivel de riesgo.
</p>

<hr>

<h2>Descripción del proyecto</h2>

<p>
<strong>Hospital IA</strong> es una aplicación web donde el doctor ingresa información del paciente como:
edad, diagnóstico, síntomas e historial médico.  
El sistema compara estos datos con historiales anteriores almacenados en texto plano y genera un análisis inteligente.
</p>

<ul>
  <li>Clasificación del riesgo: alto, medio o bajo</li>
  <li>Explicación basada en casos similares</li>
</ul>

<hr>

<h2>Funcionamiento de la IA</h2>

<ol>
  <li>Se leen historiales desde datos.txt</li>
  <li>Se comparan similitudes entre pacientes</li>
  <li>Se construye un contexto para la IA</li>
  <li>Se envía a la API de Groq</li>
  <li>La IA retorna riesgo + explicación</li>
</ol>

<hr>

<h2>Tecnologías utilizadas</h2>

<h3>Frontend</h3>
<ul>
  <li>React</li>
  <li>JavaScript</li>
  <li>Consumo de API REST</li>
</ul>

<h3>Backend</h3>
<ul>
  <li>Python</li>
  <li>Flask</li>
</ul>

<hr>

<h2>Proyecto académico</h2>

<p>
Proyecto desarrollado con fines académicos integrando:
</p>

<ul>
  <li>Desarrollo web (React + Flask)</li>
  <li>Inteligencia artificial con Groq</li>
  <li>Procesamiento de datos clínicos simulados</li>
</ul>
