.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1377 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1377 demo
grafico:
	./bin/ara1377 grafico > assets/grafico.svg
serve:
	./bin/ara1377 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1377 grafico > /tmp/ara1377-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1377-grafico-check.svg
	./bin/ara1377 demo > /dev/null
	./bin/ara1377 archive exemplo/dados.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
