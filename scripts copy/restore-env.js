const fs = require('fs');
const path = require('path');

const rootDir = process.cwd();
const targetEnvPath = path.join(rootDir, '.env');
const logFile = path.join(rootDir, 'restore_debug.log');

function log(message) {
    const timestamp = new Date().toISOString();
    const formattedMessage = `[${timestamp}] ${message}\n`;
    console.log(message); // Log to console (build logs)
    try {
        fs.appendFileSync(logFile, formattedMessage); // Log to file
    } catch (e) {
        console.error('Failed to write to log file:', e);
    }
}

// Function to recursively find .env file
function findEnvFile(dir) {
    if (!fs.existsSync(dir)) return null;

    try {
        const files = fs.readdirSync(dir);
        for (const file of files) {
            const fullPath = path.join(dir, file);
            const stat = fs.statSync(fullPath);

            if (stat.isDirectory()) {
                const found = findEnvFile(fullPath);
                if (found) return found;
            } else if (file === '.env') {
                return fullPath;
            }
        }
    } catch (e) {
        log(`Error scanning directory ${dir}: ${e.message}`);
    }
    return null;
}

log('--- Environment Restoration Script Started ---');
log(`Current Working Directory: ${rootDir}`);
log(`Target Path: ${targetEnvPath}`);

try {
    // Check if target .env already exists
    if (fs.existsSync(targetEnvPath)) {
        log('✅ .env file already exists in root.');
        const content = fs.readFileSync(targetEnvPath, 'utf8');
        log(`   Content length: ${content.length} bytes`);
    } else {
        log('⚠️ .env file missing in root. Searching for backup...');

        // Search in local directories
        const searchDirs = ['.builds', '.build', 'config', '.config'];

        // ALSO Search in parent directories (Hostinger specific fix)
        // Since build runs in .builds/source/repository, we need to go up to .builds/config
        const parentSearchDirs = [
            path.join('..', 'config'),
            path.join('..', '..', 'config'),
            path.join('..', '..', '.builds', 'config'),
            path.join('..', '..', '..', 'config')
        ];

        let sourcePath = null;

        // 1. Scan local folders
        for (const dirName of searchDirs) {
            const searchDir = path.join(rootDir, dirName);
            log(`Scanning local ${searchDir}...`);
            sourcePath = findEnvFile(searchDir);
            if (sourcePath) break;
        }

        // 2. Scan parent folders if not found
        if (!sourcePath) {
            for (const relativePath of parentSearchDirs) {
                const searchDir = path.resolve(rootDir, relativePath);
                log(`Scanning parent ${searchDir}...`);
                // Direct file check first (simpler)
                const directFile = path.join(searchDir, '.env');
                if (fs.existsSync(directFile)) {
                    sourcePath = directFile;
                    break;
                }
                // Then recursive search
                sourcePath = findEnvFile(searchDir);
                if (sourcePath) break;
            }
        }

        if (sourcePath) {
            log(`✅ Found .env at: ${sourcePath}`);
            log('   Restoring to root...');
            fs.copyFileSync(sourcePath, targetEnvPath);
            log('✅ Successfully restored .env file to root.');

            // Verify
            if (fs.existsSync(targetEnvPath)) {
                const content = fs.readFileSync(targetEnvPath, 'utf8');
                log(`   Verification: File exists, ${content.length} bytes.`);
            } else {
                log('   ❌ Verification FAILED: File still missing after copy.');
            }

        } else {
            log('❌ Could not find .env in any known location.');
            log('   Listing top-level directories to help debugging:');
            try {
                const files = fs.readdirSync(rootDir);
                files.forEach(f => {
                    try {
                        const stat = fs.statSync(path.join(rootDir, f));
                        log(`   - ${f} (${stat.isDirectory() ? 'DIR' : 'FILE'})`);
                    } catch (e) { }
                });
            } catch (e) {
                log('   (Could not list root directory)');
            }
        }
    }
} catch (error) {
    log(`❌ Critical Error: ${error.message}`);
}

log('--- Script Finished ---');
