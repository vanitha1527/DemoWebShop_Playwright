pipeline {
    agent any

    options {
        timestamps()
        timeout(time: 30, unit: 'MINUTES')
    }

    stages {

        stage('1. Checkout Code') {
            steps {
                checkout scm
                echo 'GitHub checkout successful'
            }
        }

        stage('2. Verify Environment') {
            steps {
                bat 'node --version'
                bat 'npm --version'
                bat 'git --version'
            }
        }

        stage('3. Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('4. Install Playwright Browser') {
            steps {
                bat 'npx playwright install chromium'
            }
        }

        stage('5. Execute Playwright Tests') {
            steps {
                bat 'npx playwright test'
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts:
                'playwright-report/**, test-results/**',
                allowEmptyArchive: true
        }

        success {
            echo 'Pipeline executed successfully!'
        }

        failure {
            echo 'Pipeline execution failed!'
        }
    }
}
