CA65 ?= ca65
LD65 ?= ld65
BUILD := build

.PHONY: rom clean test
rom: $(BUILD)/oskar-og-waken.nes

$(BUILD):
	mkdir -p $(BUILD)

$(BUILD)/main.o: engine/src/main.s | $(BUILD)
	$(CA65) -g -o $@ $<

$(BUILD)/oskar-og-waken.nes: $(BUILD)/main.o engine/nes.cfg
	$(LD65) -C engine/nes.cfg -o $@ $(BUILD)/main.o

clean:
	rm -f $(BUILD)/*.o $(BUILD)/*.nes

test:
	python3 tests/validate_project.py
	node --test tests/playtest.test.js
