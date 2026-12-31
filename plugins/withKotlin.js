const { withProjectBuildGradle } = require('expo/config-plugins')

// Expo sets the catalog version, but the React Native plugin brings its own
// Kotlin Gradle plugin onto the root classpath. Keep both versions aligned.
module.exports = (config, { version }) =>
  withProjectBuildGradle(config, (project) => {
    const dependency = 'org.jetbrains.kotlin:kotlin-gradle-plugin'
    project.modResults.contents = project.modResults.contents.replace(
      /org\.jetbrains\.kotlin:kotlin-gradle-plugin(?::[\d.]+)?(?=['"])/,
      dependency + ':' + version,
    )
    return project
  })
