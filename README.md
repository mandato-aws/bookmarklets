# AWS Console Bookmarklets
Web Browser Bookmarklets for the AWS Console.
The bookmarklets available here are intended to further enhance the Web Console experience by adding additional functionality.

## List of Bookmarklets

| Bookmarklet | Site | Description |
| --- | --- | --- |
| [S3 Downloader](/aws/s3-downloader/README.md) | AWS Console (S3) | Downloads multiple files from a bucket's object list. |
| [GitHub New Release](/github/new-release/README.md) | GitHub | Fills in the tag and title on the New release page from a version number and publishes after confirmation. |

## Building
Bookmarklets with a readable `*.src.js` source are compiled to a one-line `javascript:` version with:

```
node scripts/build.js
```

## Changelog
See the [Changelog](CHANGELOG.md) for a full history.

## Resources
The following resources may be used to create Bookmarklets.

[**Making Bookmarklets**](https://gist.github.com/caseywatts/c0cec1f89ccdb8b469b1) by [Casey Watts](https://github.com/caseywatts) is an excellent introduction to how Bookmarklets work with an example how to get started.

[**Bookmarklet Maker**](https://caiorss.github.io/bookmarklet-maker/) by [Caio Rordrigues](https://github.com/caiorss)  allows you to generate Javascript that is safe to use as a bookmark value.
The site also includes suggestions and tips how to get started.

## LICENSE
MIT License

Copyright &copy; 2025 Angelo Mandato

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

**THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.**