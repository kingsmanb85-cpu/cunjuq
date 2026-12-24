import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const signingEnvironment = [
  'ANDROID_KEYSTORE_PATH',
  'ANDROID_KEYSTORE_PASSWORD',
  'ANDROID_KEY_ALIAS',
  'ANDROID_KEY_PASSWORD',
];

export function configureAndroidReleaseSigning(contents) {
  const signingStart = contents.indexOf('    signingConfigs {');
  const signingEnd = contents.indexOf('\n    }\n    buildTypes {', signingStart);
  if (signingStart < 0 || signingEnd < 0) {
    throw new Error('Android signing configuration block was not found.');
  }
  const releaseSigning = `
        release {
            storeFile file(System.getenv("ANDROID_KEYSTORE_PATH"))
            storePassword System.getenv("ANDROID_KEYSTORE_PASSWORD")
            keyAlias System.getenv("ANDROID_KEY_ALIAS")
            keyPassword System.getenv("ANDROID_KEY_PASSWORD")
        }`;
  let updated = contents.slice(0, signingEnd) + releaseSigning + contents.slice(signingEnd);

  const releaseStart = updated.indexOf('        release {', updated.indexOf('    buildTypes {'));
  const releaseEnd = updated.indexOf('\n        }', releaseStart);
  const debugSigning = 'signingConfig signingConfigs.debug';
  const debugSigningIndex = updated.indexOf(debugSigning, releaseStart);
  if (releaseStart < 0 || releaseEnd < 0 || debugSigningIndex < 0 || debugSigningIndex > releaseEnd) {
    throw new Error('Android release build type signing configuration was not found.');
  }
  updated = updated.slice(0, debugSigningIndex) +
    'signingConfig signingConfigs.release' +
    updated.slice(debugSigningIndex + debugSigning.length);
  return updated;
}

async function main() {
  const missing = signingEnvironment.filter((name) => !process.env[name]);
  if (missing.length > 0) throw new Error(`Missing required signing environment variables: ${missing.join(', ')}`);
  const gradleFile = path.resolve('android/app/build.gradle');
  const current = await readFile(gradleFile, 'utf8');
  await writeFile(gradleFile, configureAndroidReleaseSigning(current));
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main().catch((error) => {
    console.error(error instanceof Error ? error.message : 'Android release signing setup failed.');
    process.exitCode = 1;
  });
}
