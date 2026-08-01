# Certificates Folder

This folder is required by VoltBuilder for signing Android and iOS builds.

## Android (Release APK/AAB)
1. Generate a keystore using VoltSigner (https://volt.build/signer/) or keytool:
   ```bash
   keytool -genkey -v -keystore android.keystore -alias key0 -keyalg RSA -keysize 2048 -validity 10000
   ```
2. Place `android.keystore` in this folder.
3. Update `voltbuilder.json`:
   ```json
   {
     "androidKeystore": "certificates/android.keystore",
     "androidKeystorePassword": "YOUR_PASSWORD",
     "androidAlias": "key0",
     "androidAliasPassword": "YOUR_PASSWORD",
     "androidPackageType": "bundle",
     "release": "release"
   }
   ```

## iOS (Optional)
- Use VoltSigner to generate iOS certificates without a Mac.
- Place `.p12` and `.mobileprovision` files here.
- Update the `ios*` fields in `voltbuilder.json`.

## Debug Builds
For debug builds, you can leave this folder empty. VoltBuilder will auto-sign debug APKs.
