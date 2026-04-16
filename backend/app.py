from flask import Flask, request, jsonify #Flask - crea el servidor, request - permite que vengan los datos, jsonify - envia los textos en formato json 
from dotenv import load_dotenv#accede al archivo .env
from openai import OpenAI
from flask_cors import CORS
import os

load_dotenv()#accede al archivo .env

#print("API KEY:", os.getenv("GROQ_API_KEY")) #muestra que si este accediendo a la api key en consola

app = Flask(__name__)#crea el servidor web

CORS(app)# le da permiso al front para conectarse

client = OpenAI( #configura la conexion. mira donde debe ir a buscar
    #api_key=os.getenv("GROQ_API_KEY"),#accede a la api key
    base_url="https://api.groq.com/openai/v1"#de donde viene a ia
)

    
def obtener_pacientes():
    with open("datos.txt", "r", encoding="utf-8") as f:#abre elarchivo txt lee todo y lo convierte en texto
        contenido = f.read()#el texto se guarda en esta variable
    
    pacientes = contenido.split("---")#split corta el texto cada que ve un --- que es lo que separa a cada paciente y los pone en una lista
    return [p.strip() for p in pacientes if p.strip()]#Hace 3 cosas
    #1. for p in pacientes recorre la lista de pacientes
    #2. p.strp() elimina espacios en blanco o saltos de línea vacíos al inicio y al final de cada paciente
    #3. if p.strip() Es un filtro de seguridad. Si por error dejaste líneas vacías al final del archivo, esto las ignora para que no den error después

def buscar_similares(edad, diagnostico, sintomas):#datos llamados a la funcion
    pacientes = obtener_pacientes()#trae la lista de pacientes
    resultados = []#hace la lista de que tan parecido es cada paciente

    for p in pacientes:#revisa uno por uno los pacientes
        score = 0#reinicia el puntaje para cada paciente estudiado

        if str(edad) in p:#si la edad coincide +1
            score += 1
        if diagnostico.lower() in p.lower():#si el diagnostico aparece en el texto +2
            score += 2
        if sintomas.lower() in p.lower():#si los sintomas coinciden +2
            score += 2

        resultados.append((score, p))#guarda el puntaje y la descripcion del paciente

    resultados.sort(reverse=True, key=lambda x: x[0])#hace 3 cosas
    #1. .sort ordena la lista 
    #2. reverse=True pone los puntajes mas altos osea los datos mas parecidos arriba 
    #3. key=lambda x: x[0] le dice a python que ordene segun el primer elemento de resultados.append osea segun el puntaje 

    top_pacientes = [p[1] for p in resultados[:2]]  # toma solo los 2 primeros pacientes
    return "\n---\n".join(top_pacientes)#Une los textos de esos dos pacientes con una línea de guiones 
    #en medio para que queden bien presentados como un solo texto

@app.route('/')#crea un acceso al servidor 
def home():
    return "API con IA (Groq) funcionando"#esto aparece en la web 

@app.route('/analizar', methods=['POST'])#desde aqui se accede a los datos
def analizar():
    data = request.json#esta variable trae los datos dados 
    riesgo = "desconocido"
    explicacion = ""

    #aqui se traen los datos desde el request.json
    edad = data.get('edad')
    diagnostico = data.get('diagnostico')
    sintomas = data.get('sintomas')
    historial = data.get('historial')

    #este es el prompt que le daremos a la ia para que nos conteste 
    contexto = buscar_similares(edad, diagnostico, sintomas)

    prompt = f"""
    Eres un sistema experto en análisis de riesgo hospitalario.
    A continuación tienes datos históricos de pacientes:
    {contexto}

    Analiza el siguiente paciente:
    Edad: {edad}
    Diagnóstico: {diagnostico}
    Síntomas: {sintomas}
    Historial: {historial}

    Basándote en los datos históricos, clasifica el riesgo de reingreso en:
    alto, medio o bajo.

    IMPORTANTE:
    - El riesgo debe ser SOLO una palabra: alto, medio o bajo.
    - La explicación debe ser clara, un poco más detallada y basada en similitudes con los pacientes del contexto.

    Responde EXACTAMENTE así:

    Riesgo: (alto, medio o bajo)
    Explicación: Explica por qué, mencionando similitudes con pacientes anteriores, síntomas y antecedentes.
    """
    #El try except Exception hace que si se cae el internet o algo falla 
    #atrapa el error y muestra que paso
    try:
        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",  #modelo groq que estamos usando
            messages=[
                {"role": "user", "content": prompt}
            ]
        )

        texto = response.choices[0].message.content

# separar riesgo y explicación
        riesgo = ""
        explicacion = ""

        if "Riesgo:" in texto and "Explicación:" in texto:
            partes = texto.split("Explicación:")
            riesgo_texto = partes[0].replace("Riesgo:", "").strip().lower()

            # Limpiar el riesgo (solo alto, medio o bajo)
            if "alto" in riesgo_texto:
                riesgo = "alto"
            elif "medio" in riesgo_texto:
                riesgo = "medio"
            elif "bajo" in riesgo_texto:
                riesgo = "bajo"
            else:
                riesgo = "desconocido"
            explicacion = partes[1].strip()
        else:
            explicacion = texto  # fallback si algo falla

    except Exception as e:
        print("ERROR:", e)
        explicacion = f"Error con la IA: {str(e)}"
        riesgo = "error"  #muestra el error en la consola 

    return jsonify({
        "riesgo": riesgo,
        "explicacion": explicacion
    })


if __name__ == '__main__':
    app.run(debug=True)