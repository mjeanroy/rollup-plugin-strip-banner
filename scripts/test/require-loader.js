/**
 * The MIT License (MIT)
 *
 * Copyright (c) 2016-2023 Mickael Jeanroy
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

/**
 * Custom Jasmine loader that loads files with `require()` instead of the default `import()`.
 *
 * Specs use ES module syntax with extensionless imports: they must go through `@babel/register`,
 * which only hooks into `require()`. Jasmine 7 dropped the `jsLoader: 'require'` option, so a custom
 * loader is now the way to force this.
 *
 * @param {string} modulePath The module path (or import specifier) to load.
 * @return {Promise<*>} A promise resolved with the loaded module.
 */
module.exports = function requireLoader(modulePath) {
  return new Promise((resolve) => {
    // eslint-disable-next-line import/no-dynamic-require, global-require
    resolve(require(modulePath));
  });
};
