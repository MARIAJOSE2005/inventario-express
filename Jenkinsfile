
pipeline {
    agent any

    stages {

        stage('1. Validar herramientas') {
            steps {
                bat 'node --version'
                bat 'npm --version'
                bat 'git --version'
                bat 'docker --version'
            }
        }

        stage('2. Instalar dependencias') {
            steps {
                bat 'npm ci'
            }
        }

        stage('3. Ejecutar pruebas') {
            steps {
                bat 'npm test'
            }
        }

        stage('4. Construir proyecto') {
            steps {
                bat 'npm run build'
            }
        }

        stage('5. Construir imagen Docker') {
            steps {
                bat 'docker build -t inventario-express:1.0 .'
            }
        }

        stage('6. Despliegue simulado') {
            steps {
                bat 'docker rm -f inventario-express-test || exit /b 0'
                bat 'docker run -d --name inventario-express-test -p 3000:3000 inventario-express:1.0'
                bat 'powershell -NoProfile -Command "Start-Sleep -Seconds 5; $r = Invoke-RestMethod http://localhost:3000/health; if ($r.status -ne ''ok'') { exit 1 }; Write-Host ''Despliegue correcto''"'
            }
        }
    }

    post {
        success {
            echo 'PIPELINE COMPLETADO CORRECTAMENTE'
        }
        failure {
            echo 'EL PIPELINE PRESENTO UN ERROR'
        }
    }
}
