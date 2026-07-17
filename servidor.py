from flask import Flask, request
import sqlite3

app = Flask(__name__)

def inicializar_db():
    conn = sqlite3.connect('nexa_smile.db')
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS usuarios (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT,
            apellidos TEXT,
            correo TEXT,
            telefono TEXT,
            fecha DATE,
            genero TEXT,
            password TEXT
        )
    ''')
    conn.commit()
    conn.close()

@app.route('/registro', methods=['POST'])
def registro():
    data = request.form
    conn = sqlite3.connect('nexa_smile.db')
    cursor = conn.cursor()
    cursor.execute('INSERT INTO usuarios (nombre, apellidos, correo, telefono, fecha, genero, password) VALUES (?, ?, ?, ?, ?, ?, ?)',
                    (data['nombre'], data['apellidos'], data['correo'], data['telefono'], data['fecha'], data['genero'], data['password']))
    conn.commit()
    conn.close()
    return "Registro guardado correctamente"

@app.route('/login', methods=['POST'])
def login():
    correo = request.form['correo']
    password = request.form['password']
    
    conn = sqlite3.connect('nexa_smile.db')
    cursor = conn.cursor()
    cursor.execute('SELECT password FROM usuarios WHERE correo = ?', (correo,))
    resultado = cursor.fetchone()
    conn.close()
    
    if resultado and resultado[0] == password:
        return "Acceso concedido"
    else:
        return "Correo o contraseña incorrectos"

if __name__ == '__main__':
    inicializar_db()
    app.run(port=5000)