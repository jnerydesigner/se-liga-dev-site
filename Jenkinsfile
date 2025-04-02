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
        stage('Install PM2') {
            steps {
                script {
                    sh 'npm install pm2 -g'
                }
            }
        }
        stage("Deploy Se Liga Dev"){
            steps {
                script {
                    sh './deploy.sh'
                }
            }
        }
    }
}