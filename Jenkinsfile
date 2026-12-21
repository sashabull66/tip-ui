def server = Artifactory.server 'alfa-laboratory'
def UUID_DIR = UUID.randomUUID().toString()
def buildInfo = Artifactory.newBuildInfo()
def rtDocker = Artifactory.docker server: server


def packageName
def imageVersion
def dockerRegistry
def dockerRepository

pipeline {
    agent {
        kubernetes {
            inheritFrom 'nodejs-20'
            defaultContainer 'nodejs-20-builder'
            customWorkspace UUID.randomUUID().toString()
        }
    }

    parameters {
        string(name: 'branch', description: 'branch to build', defaultValue: 'master')
        string(name: 'task_id', description: 'task_id for tracing', defaultValue: '')
        string(name: 'chain_id', description: 'chainId for fetch deployment info', defaultValue: '')
        string(name: 'artifact_target_type', description: 'RELEASE|SNAPSHOT|BUILD', defaultValue: 'SNAPSHOT')
        string(name: 'commit_from', description: 'start commit', defaultValue: '')
        string(name: 'commit_to', description: 'end commit', defaultValue: '')
    }

    options {
        skipStagesAfterUnstable()
        timestamps()
    }

    stages {
        stage('define build method') {
            steps {
                script {
                    server             = Artifactory.server 'alfa-laboratory'
                    packageJsonProps   = readJSON file: 'package.json'
                    packageName        = packageJsonProps.name
                    packageJsonVersion = packageJsonProps.version
                    uniquePostfix      = getCurrentTime()
                    group              = "ru/alfabank/$packageName"

                    installDependenciesCommand  = 'yarn install --frozen-lockfile'
                    buildCommand                = 'yarn build'

                    switch (params.artifact_target_type) {
                        case 'BUILD':
                            break

                        case 'SNAPSHOT':
                            imageVersion  = "$packageJsonVersion-SNAPSHOT-$uniquePostfix"
                            break

                        case 'RELEASE':
                            imageVersion  = "$packageJsonVersion"
                            break

                        default:
                            markAsUnstable()
                            break
                    }
                }
            }
        }

        stage('install dependencies') {
            steps {
                script {
                    notifyBitbucketWithState 'INPROGRESS'

                    sh "$installDependenciesCommand"
                }
            }
        }

        stage('build') {
            steps {
                script {
                   sh "$buildCommand"
                }
            }
        }

        stage('build docker') {
            when {
                expression {
                    params.artifact_target_type == 'RELEASE' || params.artifact_target_type == 'SNAPSHOT'
                }
            }

            steps {
                script {
                    switch(params.artifact_target_type) {
                        case 'RELEASE':
                          dockerRepository = 'mobile-docker-releases'
                          break

                        case 'SNAPSHOT':
                          dockerRepository = 'mobile-docker-snapshots'
                          break
                    }

                    dockerRegistry = "${dockerRepository}.binary.alfabank.ru"

                    sh "yarn build:docker:compiled name=$packageName version=$imageVersion registry=$dockerRegistry artifact=$artifact_target_type"
                }
            }
        }
        
        stage('publish docker') {
            when {
                expression {
                    params.artifact_target_type == 'RELEASE' || params.artifact_target_type == 'SNAPSHOT'
                }
            }

            environment {
                JENKINS_ARTIFACTORY = credentials('jenkins-artifactory')
            }

            steps {
                script {
                    // Скачиваем jfrog для обогащения манифеста докер образа пропсами, необходимыми платформе
                    sh("curl -Lo /var/lib/jenkins/.bin/jfrog --create-dirs http://binary/artifactory/banksoft/jfrog/jfrog")
                    sh("chmod +x /var/lib/jenkins/.bin/jfrog")
                    sh('/var/lib/jenkins/.bin/jfrog rt c binary --url=http://binary/artifactory --user=$JENKINS_ARTIFACTORY_USR --password=$JENKINS_ARTIFACTORY_PSW')

                    def manifestName = 'manifest.json'

                    def url = sh(returnStdout: true, script: 'git config remote.origin.url').trim().replace('ssh://', 'ssh:/')
                    def artifactGroup = group.replace('/', '.')
                    def repoUrl = sh(returnStdout: true, script: 'git config remote.origin.url').trim()
                    def commit = sh(returnStdout: true, script: 'git rev-parse HEAD').trim()
                    def lastCommitHash = sh(script: 'git log -n 1 --pretty=format:"%H"', returnStdout: true)

                    // Пропсы, необходимыми платформе
                    def rtProps = "version=$imageVersion;" +
                        "Module-Origin=$url;" +
                        "platform=true;" +
                        "platform.label=FRONT;" +
                        "platform.app=true;" +
                        "platform.artifact.name=$packageName;" +
                        "platform.artifact.group=$artifactGroup;" +
                        "platform.deployment.app-name=$packageName;" +
                        "platform.artifact-type=service;" +
                        "platform.deployment.id=$dockerRegistry/$packageName;" +
                        "platform.service.id=$dockerRegistry/$packageName;" +
                        "platform.git.branch=${params.branch};" +
                        "platform.git.repo-url=$repoUrl;" +
                        "platform.git.commit-id=$commit;" +
                        "vcs.revision=$lastCommitHash;"

                    def dockerImageName = "$dockerRegistry/$packageName:$imageVersion"

                    buildInfo = rtDocker.push "$dockerImageName", "$dockerRepository"
                    server.publishBuildInfo buildInfo

                    // Обновляем пропсы докер образа в артифактори, необходимыми платформе
                    sh("/var/lib/jenkins/.bin/jfrog rt sp \"$dockerRepository/$packageName/$imageVersion/$manifestName\" \"$rtProps\"")

                    def imageDigest = sh(script: "docker inspect --format='{{index .RepoDigests 0}}' '$dockerImageName' | grep -oP '(?<=@).*'", returnStdout: true)

                    // обходим все модули и артефакты - ищем manifest.json и записываем его checksum в описание билда.
                    // Это необходимо для работы SAST и именно в такой последовательности
                    buildInfo.modules.each {
                        it.artifacts.each {
                            if(it.name == manifestName) {
                                def checksum = it.sha1

                                currentBuild.description = "artifact_app_sha1:$checksum"
                                currentBuild.description += "\nversion:$imageVersion"
                                currentBuild.description += "\nserviceName:$packageName"
                                currentBuild.description += "\ndockerImageDigest:$imageDigest"
                            }
                        }
                    }
                }
            }
        }
    }

    post {
        failure {
            notifyBitbucketWithState 'FAILED'
        }
        success {
            notifyBitbucketWithState 'SUCCESS'
        }
    }
}

def markAsUnstable() {
    currentBuild.result = 'UNSTABLE'
}

def retrieveShapshotVersion() {
    return sh(returnStdout: true, script: 'git rev-parse HEAD').trim()
}

def notifyBitbucketWithState(String state) {
    if ('SUCCESS' == state || 'FAILED' == state) {
        currentBuild.result = state         // Set result of currentBuild !Important!
    }
    notifyBitbucket()
}

def getCurrentTime() {
    return java.time.LocalDateTime.now().format(java.time.format.DateTimeFormatter.ofPattern("yyyyMMdd.HHmmss"))
}
