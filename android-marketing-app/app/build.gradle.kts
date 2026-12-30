plugins {
    id("com.android.application")
}

val keystoreFile = file("upmeds-marketing-release.jks")
val keystorePasswordEnv = System.getenv("UPMEDS_KEYSTORE_PASS") ?: "UpmedsField@2026"

android {
    namespace = "in.upmeds.marketing"
    compileSdk = 35

    defaultConfig {
        applicationId = "in.upmeds.marketing"
        minSdk = 24
        targetSdk = 35
        versionCode = 1
        versionName = "1.0.0"
    }

    signingConfigs {
        if (keystoreFile.exists()) {
            create("release") {
                storeFile = keystoreFile
                storePassword = keystorePasswordEnv
                keyAlias = "upmeds_field"
                keyPassword = keystorePasswordEnv
            }
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            if (keystoreFile.exists()) {
                signingConfig = signingConfigs.getByName("release")
            }
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}
