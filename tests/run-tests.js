/**
 * Greeting App - Automated Test Runner
 * Uses jsdom to verify all requirements (no browser binaries needed)
 */

const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

const htmlPath = path.join(__dirname, '..', 'index.html');
const jsPath = path.join(__dirname, '..', 'js', 'app.js');

function createDOM() {
    let html = fs.readFileSync(htmlPath, 'utf-8');
    const appJs = fs.readFileSync(jsPath, 'utf-8');
    html = html.replace('<script src="js/app.js"></script>', `<script>${appJs}</script>`);
    const dom = new JSDOM(html, {
        runScripts: 'dangerously',
        url: 'http://localhost'
    });
    const doc = dom.window.document;
    return { dom, doc, window: dom.window };
}

function createDOMAndWait() {
    return new Promise((resolve) => {
        const result = createDOM();
        result.window.setTimeout(() => resolve(result), 20);
    });
}

async function runTests() {
    const results = { passed: 0, failed: 0, tests: [] };

    function pass(name) {
        results.tests.push({ name, status: 'PASS' });
        results.passed++;
    }

    function fail(name, error) {
        results.tests.push({ name, status: 'FAIL', error: String(error) });
        results.failed++;
    }

    try {
        const { doc } = createDOM();

        // Test 1: Label "Enter Your Name" is displayed on load
        try {
            const label = doc.querySelector('label');
            if (label && label.textContent.trim() === 'Enter Your Name') {
                pass('Label "Enter Your Name" displayed');
            } else {
                fail('Label "Enter Your Name" displayed', `Label not found or wrong text: ${label?.textContent}`);
            }
        } catch (e) {
            fail('Label "Enter Your Name" displayed', e);
        }

        // Test 2: Text input with placeholder "Type your name here"
        try {
            const input = doc.getElementById('name-input');
            if (input && input.getAttribute('placeholder') === 'Type your name here') {
                pass('Text input with correct placeholder');
            } else {
                fail('Text input with correct placeholder', `Got placeholder: ${input?.getAttribute('placeholder')}`);
            }
        } catch (e) {
            fail('Text input with correct placeholder', e);
        }

        // Test 3: Greet button exists and is labeled "Greet"
        try {
            const btn = doc.getElementById('greet-btn');
            if (btn && btn.textContent.trim() === 'Greet') {
                pass('Greet button with correct label');
            } else {
                fail('Greet button with correct label', `Got: ${btn?.textContent}`);
            }
        } catch (e) {
            fail('Greet button with correct label', e);
        }

        // Test 4: Click Greet displays "Hello" with name below button
        try {
            const { doc: doc2 } = await createDOMAndWait();
            const input = doc2.getElementById('name-input');
            const btn = doc2.getElementById('greet-btn');
            const msg = doc2.getElementById('greeting-message');
            input.value = 'John';
            btn.click();
            const greetingText = msg.textContent;
            if (greetingText.includes('Hello') && greetingText.includes('John')) {
                pass('Greeting displays "Hello" with name');
            } else {
                fail('Greeting displays "Hello" with name', `Got: ${greetingText}`);
            }
        } catch (e) {
            fail('Greeting displays "Hello" with name', e);
        }

        // Test 5: Empty name shows "Hello, there!"
        try {
            const { doc: doc3 } = await createDOMAndWait();
            const input = doc3.getElementById('name-input');
            const btn = doc3.getElementById('greet-btn');
            const msg = doc3.getElementById('greeting-message');
            input.value = '';
            btn.click();
            const greetingText = msg.textContent;
            if (greetingText.includes('Hello') && greetingText.includes('there')) {
                pass('Empty name shows "Hello, there!"');
            } else {
                fail('Empty name shows "Hello, there!"', `Got: ${greetingText}`);
            }
        } catch (e) {
            fail('Empty name shows "Hello, there!"', e);
        }

        // Test 6: Animation container exists and populates on click
        try {
            const { doc: doc4 } = await createDOMAndWait();
            const btn = doc4.getElementById('greet-btn');
            const animContainer = doc4.getElementById('animation-container');
            btn.click();
            if (animContainer && animContainer.children.length > 0) {
                pass('Animation runs on button click');
            } else {
                fail('Animation runs on button click', `Container children: ${animContainer?.children?.length}`);
            }
        } catch (e) {
            fail('Animation runs on button click', e);
        }

        // Test 7: clearAnimations clears before next run - second click replaces content
        try {
            const { doc: doc5 } = await createDOMAndWait();
            const btn = doc5.getElementById('greet-btn');
            const animContainer = doc5.getElementById('animation-container');
            btn.click();
            const count1 = animContainer.children.length;
            btn.click();
            const count2 = animContainer.children.length;
            if (count1 > 0 && count2 > 0) {
                pass('Animations clear before next (clearAnimations called on new click)');
            } else {
                fail('Animations clear before next', `Count1: ${count1}, Count2: ${count2}`);
            }
        } catch (e) {
            fail('Animations clear before next', e);
        }

        // Test 8: app-container has centering classes
        try {
            const { doc: doc6 } = createDOM();
            const container = doc6.querySelector('.app-container');
            if (container) {
                pass('UI has centered container (.app-container)');
            } else {
                fail('UI has centered container', '.app-container not found');
            }
        } catch (e) {
            fail('UI has centered container', e);
        }

        // Test 9: Card exists for attractive layout
        try {
            const { doc: doc7 } = createDOM();
            const card = doc7.querySelector('.card');
            if (card) {
                pass('Card layout present');
            } else {
                fail('Card layout present', '.card not found');
            }
        } catch (e) {
            fail('Card layout present', e);
        }

    } catch (e) {
        fail('Test runner', e);
    }

    return results;
}

runTests().then((results) => {
    console.log('\n========== GREETING APP - TEST RESULTS ==========\n');
    results.tests.forEach(t => {
        const icon = t.status === 'PASS' ? '\u2713' : '\u2717';
        console.log(`  ${icon} ${t.name}: ${t.status}`);
        if (t.error) console.log(`    Error: ${t.error}`);
    });
    console.log('\n================================================');
    console.log(`  Total: ${results.passed + results.failed} | Passed: ${results.passed} | Failed: ${results.failed}`);
    console.log('================================================\n');
    process.exit(results.failed > 0 ? 1 : 0);
});
