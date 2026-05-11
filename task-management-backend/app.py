from flask import Flask, request, jsonify
from flask_cors import CORS

from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate

from flask_jwt_extended import (
    JWTManager,
    create_access_token,
    jwt_required,
    get_jwt_identity
)

from flask_bcrypt import Bcrypt


app = Flask(__name__)

CORS(app)

# JWT Configuration
app.config['JWT_SECRET_KEY'] = 'secret-key'

# PostgreSQL Configuration
app.config['SQLALCHEMY_DATABASE_URI'] = \
    'postgresql://postgres:4697@localhost/task_management_db'

app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# Initialize Extensions
db = SQLAlchemy(app)

migrate = Migrate(app, db)

jwt = JWTManager(app)

bcrypt = Bcrypt(app)


# =========================
# DATABASE MODELS
# =========================

class User(db.Model):

    id = db.Column(db.Integer, primary_key=True)

    username = db.Column(
        db.String(100),
        nullable=False
    )

    email = db.Column(
        db.String(120),
        unique=True,
        nullable=False
    )

    password = db.Column(
        db.String(255),
        nullable=False
    )


class Task(db.Model):

    id = db.Column(
        db.Integer,
        primary_key=True
    )

    title = db.Column(
        db.String(200),
        nullable=False
    )

    priority = db.Column(
        db.String(50),
        nullable=False
    )

    status = db.Column(
        db.String(50),
        nullable=False
    )

    due = db.Column(
        db.String(50),
        nullable=False
    )

    user_id = db.Column(
        db.Integer,
        db.ForeignKey('user.id'),
        nullable=False
    )


# =========================
# AUTH APIs
# =========================

@app.route('/api/auth/register', methods=['POST'])
def register():

    data = request.get_json()

    existing_user = User.query.filter_by(
        email=data.get('email')
    ).first()

    if existing_user:

        return jsonify({
            "message": "Email already exists"
        }), 400

    hashed_password = bcrypt.generate_password_hash(
        data.get('password')
    ).decode('utf-8')

    user = User(
        username=data.get('username'),
        email=data.get('email'),
        password=hashed_password
    )

    db.session.add(user)

    db.session.commit()

    return jsonify({
        "message": "User registered successfully"
    }), 201


@app.route('/api/auth/login', methods=['POST'])
def login():

    data = request.get_json()

    user = User.query.filter_by(
        email=data.get('email')
    ).first()

    if user and bcrypt.check_password_hash(
        user.password,
        data.get('password')
    ):

        token = create_access_token(
            identity=str(user.id)
        )

        return jsonify({
            "access_token": token,
            "user": {
                "id": user.id,
                "username": user.username,
                "email": user.email
            }
        })

    return jsonify({
        "message": "Invalid credentials"
    }), 401


# =========================
# TASK APIs
# =========================

@app.route('/api/tasks', methods=['GET'])
@jwt_required()
def get_tasks():

    user_id = get_jwt_identity()

    tasks = Task.query.filter_by(
        user_id=user_id
    ).all()

    result = []

    for task in tasks:

        result.append({
            "id": task.id,
            "title": task.title,
            "priority": task.priority,
            "status": task.status,
            "due": task.due
        })

    return jsonify(result)


@app.route('/api/tasks', methods=['POST'])
@jwt_required()
def create_task():

    data = request.get_json()

    user_id = get_jwt_identity()

    task = Task(
        title=data.get('title'),
        priority=data.get('priority'),
        status=data.get('status'),
        due=data.get('due'),
        user_id=user_id
    )

    db.session.add(task)

    db.session.commit()

    return jsonify({
        "message": "Task created successfully"
    }), 201


@app.route('/api/tasks/<int:task_id>', methods=['PUT'])
@jwt_required()
def update_task(task_id):

    user_id = get_jwt_identity()

    task = Task.query.filter_by(
        id=task_id,
        user_id=user_id
    ).first()

    if not task:

        return jsonify({
            "message": "Task not found"
        }), 404

    data = request.get_json()

    task.title = data.get('title')
    task.priority = data.get('priority')
    task.status = data.get('status')
    task.due = data.get('due')

    db.session.commit()

    return jsonify({
        "message": "Task updated successfully"
    })


@app.route('/api/tasks/<int:task_id>', methods=['DELETE'])
@jwt_required()
def delete_task(task_id):

    user_id = get_jwt_identity()

    task = Task.query.filter_by(
        id=task_id,
        user_id=user_id
    ).first()

    if not task:

        return jsonify({
            "message": "Task not found"
        }), 404

    db.session.delete(task)

    db.session.commit()

    return jsonify({
        "message": "Task deleted successfully"
    })


# =========================
# RUN SERVER
# =========================

if __name__ == '__main__':

    app.run(debug=True)