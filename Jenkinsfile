pipeline {
    agent any
    tools {
        nodejs 'NodeJS20' // Nome que você configurou no Jenkins
    }
    stages {
        stage('Check Node Version') {
            steps {
                script {
                    def nodeVersion = sh(script: 'node -v', returnStdout: true).trim()
                    echo "Node.js version: ${nodeVersion}"
                }
            }
        }
    }
}