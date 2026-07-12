pipeline {
  agent {
    docker {
      image 'node:20-bookworm'
      args '-u root:root'
    }
  }

  environment {
    CI = 'true'
  }

  stages {
    stage('Install dependencies') {
      steps {
        sh 'npm install'
      }
    }

    stage('Install Playwright browsers') {
      steps {
        sh 'npx playwright install --with-deps chromium'
      }
    }

    stage('Run Playwright smoke tests') {
      steps {
        sh 'npm run test:smoke -- --reporter=line,html'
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
