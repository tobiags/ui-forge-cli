import chalk from 'chalk';
import gradient from 'gradient-string';
import ora from 'ora';
let verboseMode = false;
let dryRunMode = false;
export function setVerboseMode(enabled) {
    verboseMode = enabled;
}
export function setDryRunMode(enabled) {
    dryRunMode = enabled;
}
export function isVerboseMode() {
    return verboseMode;
}
export function isDryRunMode() {
    return dryRunMode;
}
const theme = {
    primary: gradient(['#6366f1', '#8b5cf6', '#a855f7']),
    secondary: gradient(['#22c55e', '#16a34a']),
    success: gradient(['#22c55e', '#16a34a']),
    error: gradient(['#ef4444', '#dc2626']),
    rainbow: gradient(['#f472b6', '#c084fc', '#818cf8', '#22d3ee']),
    fire: gradient(['#f97316', '#ef4444', '#dc2626']),
    cyber: gradient(['#06b6d4', '#3b82f6', '#8b5cf6']),
};
const asciiLogo = `
${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('     ██╗   ██╗██╗ ██████╗████████╗ ██████╗ ██████╗ ██╗   ██╗')}
${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('     ██║   ██║██║██╔════╝╚══██╔══╝██╔═══██╗██╔══██╗╚██╗ ██╔╝')}
${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('     ██║   ██║██║██║        ██║   ██║   ██║██████╔╝ ╚████╔╝')}
${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('     ╚██╗ ██╔╝██║██║        ██║   ██║   ██║██╔══██╗  ╚██╔╝')}
${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('      ╚████╔╝ ██║╚██████╗   ██║   ╚██████╔╝██║  ██║   ██║')}
${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('       ╚═══╝  ╚═╝ ╚═════╝   ╚═╝    ╚═════╝ ╚═╝  ╚═╝   ╚═╝')}
${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('                ███████╗██╗ ██████╗ ███╗   ██╗ █████╗ ██╗')}
${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('                ██╔════╝██║██╔════╝ ████╗  ██║██╔══██╗██║')}
${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('                ███████╗██║██║  ███╗██╔██╗ ██║███████║██║')}
${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('                ╚════██║██║██║   ██║██║╚██╗██║██╔══██║██║')}
${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('                ███████║██║╚██████╔╝██║ ╚████║██║  ██║███████╗')}
${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('                ╚══════╝╚═╝ ╚═════╝ ╚═╝  ╚═══╝╚═╝  ╚═╝╚══════╝')}
`;
const coolBanner = `
${chalk.cyan('  ╔══════════════════════════════════════════════════════════════════╗')}
${chalk.cyan('  ║')}                                                                      ${chalk.cyan('║')}
${chalk.cyan('  ║')}  ${gradient(['#f472b6', '#c084fc', '#818cf8', '#22d3ee'])('██╗   ██╗██╗ ██████╗████████╗ ██████╗ ██████╗ ██╗   ██╗')}   ${chalk.cyan('║')}
${chalk.cyan('  ║')}  ${gradient(['#f472b6', '#c084fc', '#818cf8', '#22d3ee'])('██║   ██║██║██╔════╝╚══██╔══╝██╔═══██╗██╔══██╗╚██╗ ██╔╝')}   ${chalk.cyan('║')}
${chalk.cyan('  ║')}  ${gradient(['#f472b6', '#c084fc', '#818cf8', '#22d3ee'])('██║   ██║██║██║        ██║   ██║   ██║██████╔╝ ╚████╔╝')}   ${chalk.cyan('║')}
${chalk.cyan('  ║')}  ${gradient(['#f472b6', '#c084fc', '#818cf8', '#22d3ee'])('╚██╗ ██╔╝██║██║        ██║   ██║   ██║██╔══██╗  ╚██╔╝')}   ${chalk.cyan('║')}
${chalk.cyan('  ║')}  ${gradient(['#f472b6', '#c084fc', '#818cf8', '#22d3ee'])(' ╚████╔╝ ██║╚██████╗   ██║   ╚██████╔╝██║  ██║   ██║')}   ${chalk.cyan('║')}
${chalk.cyan('  ║')}  ${gradient(['#f472b6', '#c084fc', '#818cf8', '#22d3ee'])('  ╚═══╝  ╚═╝ ╚═════╝   ╚═╝    ╚═════╝ ╚═╝  ╚═╝   ╚═╝')}   ${chalk.cyan('║')}
${chalk.cyan('  ║')}                                                                      ${chalk.cyan('║')}
${chalk.cyan('  ║')}  ${chalk.white('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')}   ${chalk.cyan('║')}
${chalk.cyan('  ║')}  ${chalk.gray('         Build stunning UIs in seconds, not days')}                 ${chalk.cyan('║')}
${chalk.cyan('  ║')}                                                                      ${chalk.cyan('║')}
${chalk.cyan('  ╚══════════════════════════════════════════════════════════════════╝')}
`;
const miniLogo = `
${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('  ╔══════════════════════════════════════╗')}
${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('  ║')}  ${chalk.bold.white('UIForge')} ${chalk.gray('v1.0')}  ${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('║')}
${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('  ║')}  ${chalk.gray('Premium UI Generator')}             ${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('║')}
${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('  ╚══════════════════════════════════════╝')}
`;
const welcomeScreen = `
${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('╔══════════════════════════════════════════════════════════════════════╗')}
${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('║')}
${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('║')}  ${chalk.bold.white('███████╗██╗ ██████╗ ███╗   ██╗████████╗ ██████╗ ██████╗ ██╗   ██╗')}  ${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('║')}
${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('║')}
${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('║')}  ${chalk.bold.white('██╔════╝██║██╔════╝ ████╗  ██║╚══██╔══╝██╔═══██╗██╔══██╗╚██╗ ██╔╝')}  ${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('║')}
${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('║')}
${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('║')}  ${chalk.bold.white('███████╗██║██║  ███╗██╔██╗ ██║   ██║   ██║   ██║██████╔╝ ╚████╔╝')}   ${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('║')}
${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('║')}
${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('║')}  ${chalk.bold.white('╚════██║██║██║   ██║██║╚██╗██║   ██║   ██║   ██║██╔══██╗  ╚██╔╝')}   ${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('║')}
${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('║')}
${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('║')}  ${chalk.bold.white('███████║██║╚██████╔╝██║ ╚████║   ██║   ╚██████╔╝██║  ██║   ██║')}   ${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('║')}
${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('║')}
${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('║')}  ${chalk.bold.white('╚══════╝╚═╝ ╚═════╝ ╚═╝  ╚═══╝   ╚═╝    ╚═════╝ ╚═╝  ╚═╝   ╚═╝')}   ${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('║')}
${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('║')}
${gradient(['#6366f1', '#8b5cf6', '#a855f7'])('╚══════════════════════════════════════════════════════════════════════╝')}
`;
class ProgressTracker {
    steps = [];
    currentIndex = 0;
    spinner = null;
    start(steps) {
        this.steps = steps.map((name) => ({ name, status: 'pending' }));
        this.currentIndex = 0;
    }
    next() {
        if (this.currentIndex < this.steps.length) {
            this.steps[this.currentIndex].status = 'done';
            this.currentIndex++;
        }
    }
    skip() {
        if (this.currentIndex < this.steps.length) {
            this.steps[this.currentIndex].status = 'skip';
            this.currentIndex++;
        }
    }
    getSteps() {
        return this.steps;
    }
    render() {
        process.stdout.moveCursor(0, -this.steps.length);
        for (let i = 0; i < this.steps.length; i++) {
            const step = this.steps[i];
            let icon = chalk.gray('○');
            let color = chalk.gray;
            if (step.status === 'done') {
                icon = chalk.green('✓');
                color = chalk.green;
            }
            else if (step.status === 'skip') {
                icon = chalk.yellow('○');
                color = chalk.yellow;
            }
            else if (step.status === 'running') {
                icon = chalk.cyan('●');
                color = chalk.cyan;
            }
            process.stdout.write(`  ${icon} ${color(step.name)}\n`);
        }
    }
    startSpinner(text) {
        this.spinner = ora({
            text: chalk.cyan(text),
            spinner: 'dots',
            color: 'cyan',
        }).start();
        return this.spinner;
    }
    stopSpinner(success = true, text) {
        if (this.spinner) {
            if (success) {
                this.spinner.succeed(text ? chalk.green(text) : undefined);
            }
            else {
                this.spinner.fail(text ? chalk.red(text) : undefined);
            }
            this.spinner = null;
        }
    }
}
const progressTracker = new ProgressTracker();
export const logger = {
    logo: () => {
        console.log();
        console.log(asciiLogo);
        console.log();
    },
    welcome: () => {
        console.log();
        console.log(welcomeScreen);
        console.log();
        console.log(`  ${chalk.gray('━'.repeat(76))}`);
        console.log(`  ${chalk.cyan('◆')}  ${chalk.bold.white('What would you like to build today?')}`);
        console.log(`  ${chalk.gray('━'.repeat(76))}`);
        console.log();
    },
    miniLogo: () => {
        console.log();
        console.log(miniLogo);
        console.log();
    },
    banner: () => {
        console.log();
        console.log(coolBanner);
        console.log();
    },
    success: (message) => {
        console.log('  ' + chalk.green('✓') + ' ' + chalk.green(message));
    },
    error: (message) => {
        console.log('  ' + chalk.red('✗') + ' ' + chalk.red(message));
    },
    warning: (message) => {
        console.log('  ' + chalk.yellow('⚠') + ' ' + chalk.yellow(message));
    },
    info: (message) => {
        console.log('  ' + chalk.cyan('ℹ') + ' ' + chalk.cyan(message));
    },
    debug: (message) => {
        if (verboseMode) {
            console.log('  ' + chalk.gray('🔍') + ' ' + chalk.gray(message));
        }
    },
    verbose: (message) => {
        if (verboseMode) {
            console.log('  ' + chalk.magenta('•') + ' ' + chalk.magenta(message));
        }
    },
    step: (current, total, message) => {
        const percentage = Math.round((current / total) * 100);
        const filled = Math.round((current / total) * 20);
        const empty = 20 - filled;
        const bar = '█'.repeat(filled) + '░'.repeat(empty);
        console.log(chalk.gray('  ┌─ ' + bar + ' ' + percentage + '% ─┐'));
        console.log(chalk.gray('  │') + ' ' + message + ' '.repeat(Math.max(0, 45 - message.length)) + chalk.gray('│'));
        console.log(chalk.gray('  └' + '─'.repeat(50) + '┘'));
    },
    stepSimple: (message) => {
        const steps = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
        let i = 0;
        const interval = setInterval(() => {
            process.stdout.write(`\r  ${chalk.cyan(steps[i % steps.length])} ${chalk.white(message)}`);
            i++;
        }, 80);
        setTimeout(() => {
            clearInterval(interval);
            process.stdout.write('\r' + ' '.repeat(60) + '\r');
            console.log('  ' + chalk.green('✓') + ' ' + chalk.white(message));
        }, 400);
    },
    steps: (messages, duration = 300) => {
        console.log();
        messages.forEach((msg, index) => {
            setTimeout(() => {
                console.log('  ' + chalk.cyan('→') + ' ' + chalk.white(msg));
            }, index * duration);
        });
    },
    done: () => {
        console.log();
        console.log(theme.success('  ╔═══════════════════════════════════════════════════╗'));
        console.log(theme.success('  ║') + ' ' + chalk.green.bold('🚀 UIForge Ready!') + ' '.repeat(28) + theme.success('║'));
        console.log(theme.success('  ╚═══════════════════════════════════════════════════╝'));
        console.log();
    },
    header: (message) => {
        console.log();
        console.log(chalk.bold.white('  ' + message));
        console.log();
    },
    divider: () => {
        console.log(chalk.gray('  ' + '─'.repeat(50)));
    },
    section: (title) => {
        console.log();
        console.log(chalk.bold.cyan(`  ▸ ${title}`));
        console.log();
    },
    option: (key, label, description) => {
        const keyStr = chalk.bold.cyan(`[${key}]`);
        const desc = description ? chalk.gray(` - ${description}`) : '';
        console.log(`    ${keyStr} ${label}${desc}`);
    },
    nextSteps: (projectName) => {
        console.log();
        console.log(chalk.bold.white('  Next steps:'));
        console.log();
        console.log('  ' + chalk.gray('$') + ' ' + chalk.white(`cd ${projectName}`));
        console.log('  ' + chalk.gray('$') + ' ' + chalk.white('npm install'));
        console.log('  ' + chalk.gray('$') + ' ' + chalk.green('npm run dev'));
        console.log();
    },
    aiProvider: (provider, type) => {
        const icon = type === 'local' ? '🏠' : '☁️';
        const label = type === 'local' ? 'Using Ollama (local)' : 'Using Groq (cloud)';
        console.log();
        console.log('  ' + chalk.cyan(icon) + ' ' + chalk.white(label));
    },
    warningBox: (title, messages) => {
        console.log();
        console.log(chalk.yellow('  ┌──────────────────────────────────────────────────┐'));
        console.log(chalk.yellow('  │') + ' ' + chalk.yellow.bold(title));
        for (const msg of messages) {
            console.log(chalk.yellow('  │') + ' ' + chalk.yellow(msg));
        }
        console.log(chalk.yellow('  └──────────────────────────────────────────────────┘'));
        console.log();
    },
    errorBox: (title, message) => {
        console.log();
        console.log(chalk.red('  ┌──────────────────────────────────────────────────┐'));
        console.log(chalk.red('  │') + ' ' + chalk.red.bold(title));
        console.log(chalk.red('  │') + ' ' + chalk.red(message));
        console.log(chalk.red('  └──────────────────────────────────────────────────┘'));
        console.log();
    },
    spinners: ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'],
    spinIndex: 0,
    spin: (message) => {
        const spinner = chalk.cyan(logger.spinners[logger.spinIndex % logger.spinners.length]);
        logger.spinIndex++;
        process.stdout.write(`\r  ${spinner} ${message}`);
    },
    clearSpin: () => {
        process.stdout.write('\r' + ' '.repeat(60) + '\r');
    },
    startSpinner: (text) => {
        return progressTracker.startSpinner(text);
    },
    stopSpinner: (success = true, text) => {
        progressTracker.stopSpinner(success, text);
    },
    progress: progressTracker,
    theme: theme,
    asciiLogo,
    coolBanner,
    welcomeScreen,
    dryRun: {
        header: (message) => {
            console.log();
            console.log(chalk.bold.yellow('  DRY RUN - No files will be created'));
            console.log(chalk.gray('  ' + '─'.repeat(50)));
            console.log();
            console.log(chalk.bold.white('  ' + message));
            console.log();
        },
        file: (action, path, reason) => {
            const icons = {
                create: chalk.green('+'),
                update: chalk.blue('~'),
                skip: chalk.gray('-'),
            };
            const icon = icons[action] || chalk.gray('-');
            const actionText = {
                create: chalk.green('CREATE'),
                update: chalk.blue('UPDATE'),
                skip: chalk.gray('SKIP'),
            };
            console.log(`  ${icon} ${chalk.bold(actionText[action] || 'SKIP')} ${chalk.white(path)}`);
            if (reason) {
                console.log(`    ${chalk.gray('→')} ${chalk.gray(reason)}`);
            }
        },
        summary: (stats) => {
            console.log();
            console.log(chalk.gray('  ' + '─'.repeat(50)));
            console.log('  ' + chalk.bold.white('Summary:'));
            console.log(`    ${chalk.green('+ Created:')} ${chalk.white(stats.created.toString())}`);
            console.log(`    ${chalk.blue('~ Updated:')} ${chalk.white(stats.updated.toString())}`);
            console.log(`    ${chalk.gray('- Skipped:')} ${chalk.white(stats.skipped.toString())}`);
            console.log(`    ${chalk.bold('  Total:')} ${chalk.bold.white(stats.total.toString())}`);
            console.log();
        },
    },
};
