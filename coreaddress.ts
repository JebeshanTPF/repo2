
import { Page,expect } from '@playwright/test';
import { testConfig } from '../testconfig';

export async function coreAddress(page: Page, hexValue: string) {

  
//    await page.getByRole('button', {
//         name: 'Load module…'
//       }).click();

  const traceProgramsButton = page.getByRole('button', {
    name: `Trace programs in ${testConfig.program}`,
    exact: true
  });
  
  await expect(traceProgramsButton).toBeVisible({ timeout: 60000 });
  
  // Click only once
  await traceProgramsButton.click();
  
  // Wait for the popup button
  const traceSelectedButton = page.getByRole('button', {
    name: /^Trace Selected/i
  });
  
  await expect(traceSelectedButton).toBeVisible({
    timeout: 30000
  });
  
  await page.waitForTimeout(1000);
  
  await traceSelectedButton.hover();
  await page.waitForTimeout(1000);
  
  await expect(traceSelectedButton).toBeEnabled();
  await traceSelectedButton.click();
  
  console.log('Trace started successfully');
  await page.getByRole('button', {
    name: 'Change terminal context'
  }).click();

  await page.getByRole('button', {
    name: 'TMS1',
    exact: true
  }).click();

  const terminalInput = page.getByRole('textbox', {
    name: 'Terminal input'
  });

  await terminalInput.fill(`zdriv noredir ${testConfig.command.toLowerCase()}`);

  await page.getByRole('button', {
    name: 'Send',
    exact: true
  }).click();

  console.log('Terminal command submitted');

  try {
    // ------------------------------------------
    // 1. STEP INTO
    // ------------------------------------------

    await page.getByRole('button', {
      name: 'Step Into',
      exact: true
    }).click({ timeout: 10000 });

    // ------------------------------------------
    // 2. OPEN ACTIVE ECB DETAILS
    // ------------------------------------------

    await page.getByRole('button', {
      name: 'Active ECBs for this terminal'
    }).click({ timeout: 10000 });

    await page.getByRole('button', {
      name: 'Dock ECB details to the right'
    }).click({ timeout: 10000 });

    // ------------------------------------------
    // 3. GET OFFSET 100 VALUE
    // ------------------------------------------

    const offset100 = page.getByRole('textbox', {
      name: 'Offset 100'
    });

    await offset100.waitFor({
      state: 'visible',
      timeout: 15000
    });

    const offsetValue = await offset100.inputValue();

    console.log('Offset 100 value:', offsetValue);
    await offset100.dblclick();

    // ------------------------------------------
    // 4. OPEN HEX EDITOR
    // ------------------------------------------

    const hexEditor = page.getByRole('grid', {
      name: 'Hex editor'
    });

    await hexEditor.waitFor({
      state: 'visible',
      timeout: 15000
    });

    await hexEditor.dblclick();

    // ------------------------------------------
    // 5. ENTER HEX VALUE
    // ------------------------------------------

    const cursor = page.locator('.cursor-text.outline');

    await cursor.waitFor({
      state: 'visible',
      timeout: 15000
    });

    await cursor.dblclick();

    // await page.keyboard.press('Control+A');
   const hexCell = page.locator(
  'div:nth-child(4) > .text-green-300 > span:nth-child(3)'
);

// Wait until the cell is visible
await hexCell.waitFor({
  state: 'visible',
  timeout: 15000
});

// Double-click to activate editing
await hexCell.dblclick();
await page.keyboard.type(hexValue);
await page.keyboard.press('Enter');
console.log('Hex block applied successfully');

console.log('Write block back clicked successfully');

    console.log('Block written successfully');

  } catch (error) {

    console.error('Core address operation failed:', error);

  } finally {

    // ------------------------------------------
    // 7. ALWAYS CLOSE TABS
    // ------------------------------------------
const dockButton = page.getByRole('button', {
  name: 'Dock Core / File Display to'
});

await dockButton.click();
await page.waitForTimeout(1500);

const closeTabs = page.getByRole('button', {
  name: /Close all tabs/i
});

console.log('Close all tabs count:', await closeTabs.count());

if (await closeTabs.count() > 0) {
  console.log('Visible:', await closeTabs.first().isVisible());
  console.log('Enabled:', await closeTabs.first().isEnabled());

  if (await closeTabs.first().isVisible() &&
      await closeTabs.first().isEnabled()) {

    await closeTabs.first().click();
    await page.waitForTimeout(1500);

    console.log('Clicked Close all tabs');
  }
} else {
  console.log('Close all tabs button is not present');
}
const offset100 = page.getByRole('textbox', {
      name: 'Offset 100'
    });

    await offset100.waitFor({
      state: 'visible',
      timeout: 15000
    });
const offsetValue = await offset100.inputValue();

  await page.getByRole('button', { name: 'Core — view core at a given' }).click();
  await page.getByRole('combobox', { name: 'Core address (hex) Shows 4096' }).fill(offsetValue);
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'View' }).click();
  await page.waitForTimeout(2000);
  /// core address view is opened now, now we can check the hex value
  }
}
