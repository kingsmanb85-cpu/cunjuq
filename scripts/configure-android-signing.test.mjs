import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { configureAndroidReleaseSigning } from './configure-android-signing.mjs';

const gradle = `    signingConfigs {
        debug {
            storeFile file('debug.keystore')
            storePassword 'android'
            keyAlias 'androiddebugkey'
            keyPassword 'android'
        }
    }
    buildTypes {
        debug {
            signingConfig signingConfigs.debug
        }
        release {
            signingConfig signingConfigs.debug
        }
    }`;

describe('Android release signing setup', () => {
  it('uses CI-keystore environment variables only for release builds', () => {
    const updated = configureAndroidReleaseSigning(gradle);
    assert.match(updated, /storePassword System\.getenv\("ANDROID_KEYSTORE_PASSWORD"\)/);
    assert.match(updated, /keyAlias System\.getenv\("ANDROID_KEY_ALIAS"\)/);
    assert.match(updated, /release \{\s*signingConfig signingConfigs\.release/);
    assert.match(updated, /debug \{\s*signingConfig signingConfigs\.debug/);
    assert.doesNotMatch(updated, /my-secret-password/);
  });

  it('fails explicitly when the generated Gradle structure changes', () => {
    assert.throws(() => configureAndroidReleaseSigning('no Android signing blocks'));
  });
});
