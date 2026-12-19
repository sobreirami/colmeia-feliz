# Add project specific ProGuard rules here.
# You can control the set of applied configuration files using the
# proguardFiles setting in build.gradle.
#
# For more details, see
#   http://developer.android.com/guide/developing/tools/proguard.html

# If your project uses WebView with JS, uncomment the following
# and specify the fully qualified class name to the JavaScript interface
# class:
#-keepclassmembers class fqcn.of.javascript.interface.for.webview {
#   public *;
#}

# Uncomment this to preserve the line number information for
# debugging stack traces.
#-keepattributes SourceFile,LineNumberTable

# If you keep the line number information, uncomment this to
# hide the original source file name.
#-renamesourcefileattribute SourceFile

# O SDK de anúncios usa o WorkManager, que abre o banco do Room por reflexão logo na
# abertura do app. Sem esta regra o R8 remove o construtor de WorkDatabase_Impl e a
# versão da loja fecha antes de mostrar a primeira tela.
-keep class * extends androidx.room.RoomDatabase { <init>(); }
