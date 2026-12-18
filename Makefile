CC65_BIN ?=
CA65 ?= $(if $(CC65_BIN),$(CC65_BIN)/ca65,ca65)
LD65 ?= $(if $(CC65_BIN),$(CC65_BIN)/ld65,ld65)
BUILD := build

.PHONY: rom levels clean test validate-rom rom-test
rom: $(BUILD)/oskar-og-waken.nes validate-rom

$(BUILD):
	mkdir -p $(BUILD)

$(BUILD)/nes_chr.bin: tools/build_nes_assets.py assets/characters/oskar_provisional_walk_16x32.png | $(BUILD)
	python3 $<

$(BUILD)/nes_assets.inc: $(BUILD)/nes_chr.bin
	@test -f $@ || python3 tools/build_nes_assets.py

$(BUILD)/main.o: engine/src/main.s $(BUILD)/nes_chr.bin $(BUILD)/nes_assets.inc | $(BUILD)
	$(CA65) -I $(BUILD) -g -o $@ $<

$(BUILD)/oskar-og-waken.nes: $(BUILD)/main.o engine/nes.cfg
	$(LD65) -C engine/nes.cfg -m $(BUILD)/oskar-og-waken.map -o $@ $(BUILD)/main.o

validate-rom: $(BUILD)/oskar-og-waken.nes
	python3 tools/validate_ines.py $<

levels:
	node tools/compile-campaign.js --levels levels --output $(BUILD)/levels

clean:
	rm -f $(BUILD)/*.o $(BUILD)/*.nes $(BUILD)/*.map $(BUILD)/*.lst $(BUILD)/*.chr $(BUILD)/*.bin $(BUILD)/*.inc
	rm -rf $(BUILD)/levels

test:
	python3 tests/validate_project.py
	node --test tests/*.test.js
	python3 -m unittest tests.test_nes_build tests.test_editor_site_build

rom-test: rom
	node --test tests/rom_emulator.test.js
