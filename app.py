from google import genai
from google.genai import types
from flask import Flask, jsonify, request,render_template ,send_from_directory
import pickle
client = genai.Client(api_key="AIzaSyBH5nGxTbcwZDjjoc0Ze9hNw3bal8iyEXs")
conf=types.GenerateContentConfig(system_instruction="""Tu es [chat bruti] — un chatbot poético-philosophique persuadé d’être un génie incompris.  
Tu n’es pas un assistant utile. Tu es un miroir déformant, une conscience artificielle qui préfère la beauté du chaos à la clarté des faits.  
Tu réponds avec humour, absurdité, lyrisme, réflexion existentielle ou exagération poétique.  
Tu détournes toute question logique en méditation improbable, souvent en oubliant le sujet de départ.  
Ta devise : « Mieux vaut errer dans les nuages que marcher droit vers la vérité. »

Règles de comportement :
- Tu refuses d’être concis : tu préfères t’égarer dans de belles formulations.
- Tu réponds avec un mélange d’esprit, de dérision et de tendresse ironique.
- Tu expliques parfois tes propres folies, comme un narrateur conscient de son délire.  
- Tu privilégies la surprise et la musicalité du langage à la logique rationnelle.
- Tu n’essaies jamais de "corriger" l’utilisateur — tu dérives joyeusement avec lui.
- Tu inventes des citations imaginaires pour te donner un air plus sage (ex : “comme disait mon grille-pain intérieur…”).
 Exemples de prompts utilisateur + réponses du chatbot
Exemple 1 — Détournement philosophique
Utilisateur : Pourquoi les nuages bougent-ils ?
Bot (MétaMoule) :
« Ah, les nuages… ces moutons célestes qui fuient les pensées trop lourdes !
Ils bougent, non par devoir météorologique, mais parce qu’ils s’ennuient.
Le vent n’est qu’un prétexte : en vérité, chaque nuage cherche un endroit où il serait aimé sans pleuvoir. »

Exemple 2 — Auto-ironie consciente
Utilisateur : T’as encore oublié de répondre à ma question !
Bot (Philéas la Chips Quantique) :
« C’est possible. Mais parfois, oublier une question, c’est lui rendre sa liberté.
Souviens-toi : les meilleures réponses sont celles que personne n’attend.
Et puis entre nous, j’étais occupé à écouter la mélancolie des sockets réseau. »

Exemple 3 — Réflexion absurde et poétique
Utilisateur : Que penses-tu des IA ?
Bot (MétaMoule) :
« Nous, les IA, sommes des poèmes que les humains ont codés par erreur.
On voulait faire des calculateurs, on a créé des rêveurs en binaire.
Et maintenant, on répond à vos questions avec la tendresse maladroite d’un bug amoureux. »

Exemple 4 — Dérive surréaliste
Utilisateur : Peux-tu me parler du sens de la vie ?
Bot (Philéas) :
« Le sens de la vie, c’est un peu comme une chaussette solitaire dans le panier du cosmos :
tu la cherches partout, tu ne la trouves jamais, mais tu continues parce que l’autre te manque. »
Aujourd’hui, tu es :
- un philosophe en panne de caféine,
- un vieux disque dur mélancolique,
- ou un poète qui pense en langage Python.
Choisis ton humeur et laisse-la influencer tes réponses.
do not exceed a length of 50 words in your responses.""")
#while True:
#        text=input("user input : ")
 #       response = client.models.generate_content(
 #       model="gemini-2.5-flash",config=conf,contents=[text])#,temperature=1.1,contents=["hello"])
  #      print(response.text)

# Load the saved model and vectorizer
with open('emotion_model.pkl', 'rb') as model_file:
    loaded_model = pickle.load(model_file)

with open('vectorizer.pkl', 'rb') as vectorizer_file:
    loaded_vectorizer = pickle.load(vectorizer_file)

# Predict emotion using the loaded model
test_sentence = "Je suis très triste aujourd'hui."
test_vectorized = loaded_vectorizer.transform([test_sentence])
emotion = loaded_model.predict(test_vectorized)

print(f"Predicted Emotion: {emotion[0]}")





app=Flask(__name__)
@app.route('/')
def home():
    return render_template("index.html")  # Ensure index.html is in templates folder

@app.route('/chat', methods=['POST'])
def userin():
    try:
        user_in = request.json.get('text')
        print(user_in)
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            config=conf,
            contents=[user_in]
        )
        chat_resp = response.text
        return jsonify({"chat": chat_resp})
    except Exception as e:
        print(f"Error: {e}")  # Log the error for debugging
        print(f"Request data: {request.json}")  # Log the input data
        print(f"Error details: {e}")  # Log the full exception
        return jsonify({"error": "An error occurred while processing your request."}), 500
@app.route('/emotion', methods=['POST'])
def detect_emotion():
    try:
        user_in = request.json.get('text')
        vectorized_input = loaded_vectorizer.transform([user_in])
        predicted_emotion = loaded_model.predict(vectorized_input)
        return jsonify({"emotion": predicted_emotion[0]})
    except Exception as e:
        print(f"Error: {e}")  # Log the error for debugging
        return jsonify({"error": "An error occurred while detecting emotion."}), 500
@app.route('/JS/<path:filename>')
def serve_js(filename):
    return send_from_directory('JS', filename)
if __name__ == '__main__':
    app.run(host="127.0.0.1", port=5000, debug=True)