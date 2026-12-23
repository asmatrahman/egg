PKG_MGR := $(shell for c in bun pnpm npm; do command -v $$c >/dev/null 2>&1 && echo $$c && break; done)

.PHONY: dist css js themes check stage serve size clean publish

CSS_FILES = src/css/00-tokens.css \
            src/css/01-base.css \
            src/css/02-layout.css \
            src/css/button.css \
            src/css/form.css \
            src/css/card.css \
            src/css/table.css \
            src/css/alert.css \
            src/css/badge.css \
            src/css/empty.css \
            src/css/feedback.css \
            src/css/avatar.css \
            src/css/accordion.css \
            src/css/nav.css \
            src/css/dialog.css \
            src/css/popover.css \
            src/css/tabs.css \
            src/css/toast.css \
            src/css/primitives.css \
            src/css/chat.css \
            src/css/extras.css

dist: check css js themes size

css:
	@mkdir -p dist docs/static
	@printf '%s\n\n' '@layer tokens, base, layout, components, utilities;' > dist/egg.css
	@cat $(CSS_FILES) >> dist/egg.css
	@esbuild dist/egg.css --minify --outfile=dist/egg.min.css
	@gzip -9 -k -f dist/egg.min.css
	@cp dist/egg.min.css docs/static/egg.min.css
	@echo "CSS: $$(wc -c < dist/egg.min.css | tr -d ' ') bytes (minified)"

js:
	@mkdir -p dist docs/static
	@esbuild egg.js --bundle --format=iife --outfile=dist/egg.js
	@esbuild egg.js --bundle --format=iife --minify --outfile=dist/egg.min.js
	@gzip -9 -k -f dist/egg.min.js
	@cp dist/egg.min.js docs/static/egg.min.js
	@echo "JS:  $$(wc -c < dist/egg.min.js | tr -d ' ') bytes (minified)"

themes:
	@mkdir -p dist docs/static
	@esbuild themes.js --bundle --format=esm --outfile=dist/themes.js
	@esbuild themes.js --bundle --format=esm --minify --outfile=dist/themes.min.js
	@gzip -9 -k -f dist/themes.min.js
	@cp dist/themes.js docs/static/themes.js
	@cp dist/themes.min.js docs/static/themes.min.js
	@echo "Themes: $$(wc -c < dist/themes.min.js | tr -d ' ') bytes (minified)"

check:
	@for f in egg.js themes.js docs/static/*.js src/js/*.js; do \
		node --check "$$f" || exit 1; \
	done
	@echo "JS syntax check passed."

stage:
	@rm -rf dist/pkg
	@mkdir -p dist/pkg
	@cp dist/egg.min.css dist/pkg/egg.min.css
	@cp dist/egg.min.js dist/pkg/egg.min.js
	@cp dist/themes.min.js dist/pkg/themes.min.js
	@cp -r src/css dist/pkg/css
	@cp -r src/js dist/pkg/js
	@cp -r skills dist/pkg/skills
	@cp README.md dist/pkg/README.md
	@cp LICENSE dist/pkg/LICENSE
	@node -e "const fs=require('fs');const pkg=JSON.parse(fs.readFileSync('package.json','utf8'));delete pkg.scripts;fs.writeFileSync('dist/pkg/package.json',JSON.stringify(pkg,null,2)+'\n');"
	@node -e "const fs=require('fs');const sz=fs.statSync('dist/pkg/egg.min.js').size;if(sz<30000)throw new Error('egg.min.js too small ('+sz+' bytes) — check sideEffects/tree-shaking!');console.log('Verified egg.min.js size:',sz,'bytes');"
	@echo "Staged npm package in dist/pkg/"

serve:
	@cd docs && zola serve

size:
	@echo ""
	@echo "Bundle:"
	@echo "CSS (src):      $$(wc -c < dist/egg.css | tr -d ' ') bytes"
	@echo "CSS (min):      $$(wc -c < dist/egg.min.css | tr -d ' ') bytes"
	@echo "CSS (gzip):     $$(wc -c < dist/egg.min.css.gz | tr -d ' ') bytes"
	@echo ""
	@echo "JS (src):       $$(wc -c < dist/egg.js | tr -d ' ') bytes"
	@echo "JS (min):       $$(wc -c < dist/egg.min.js | tr -d ' ') bytes"
	@echo "JS (gzip):      $$(wc -c < dist/egg.min.js.gz | tr -d ' ') bytes"
	@echo ""
	@echo "Themes (min):   $$(wc -c < dist/themes.min.js | tr -d ' ') bytes"
	@echo "Themes (gzip):  $$(wc -c < dist/themes.min.js.gz | tr -d ' ') bytes"

clean:
	@rm -rf dist

publish: clean dist stage
	@test -n "$(PKG_MGR)" || { echo "error: (bun, pnpm, npm) not found"; exit 1; }
	@echo "Publishing @asmatrahman/egg from dist/pkg with $(PKG_MGR)"
	@cd dist/pkg && $(PKG_MGR) publish --access public
