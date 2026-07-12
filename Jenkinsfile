pipeline {
  agent any

  environment {
    CI = 'true'
    PLAYWRIGHT_BROWSERS_PATH = "${env.WORKSPACE}/.cache/ms-playwright"
  }

  stages {
    stage('Install dependencies') {
      steps {
        script {
          if (isUnix()) {
            sh 'npm install'
          } else {
            bat 'npm install'
          }
        }
      }
    }

    stage('Install Playwright browsers') {
      steps {
        script {
          if (isUnix()) {
            sh 'npx playwright install --with-deps chromium'
          } else {
            bat 'npx playwright install chromium'
          }
        }
      }
    }

    stage('Run Playwright smoke tests') {
      steps {
        script {
          if (isUnix()) {
            sh 'npm run test:smoke -- --reporter=line,html'
          } else {
            bat 'npm run test:smoke -- --reporter=line,html'
          }
        }
      }
    }
  }

  post {
    always {
      archiveArtifacts artifacts: 'test-results/**, playwright-report/**', allowEmptyArchive: true
      publishHTML(target: [
        allowMissing: true,
        alwaysLinkToLastBuild: true,
        keepAll: true,
        reportDir: 'playwright-report',
        reportFiles: 'index.html',
        reportName: 'Playwright Report'
      ])
    }
    success {
      echo 'Playwright smoke tests passed.'
    }
    failure {
      echo 'Playwright smoke tests failed.'
    }
  }
}
