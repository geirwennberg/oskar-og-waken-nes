; NROM-256 smoke game. This initializes the PPU, draws a simple forest floor,
; uploads a 16x32 Oskar metasprite, polls the first controller, and supports jump.

.segment "HEADER"
.byte $4E,$45,$53,$1A ; iNES
.byte $02             ; 32 KiB PRG, NROM-256
.byte $01             ; 8 KiB CHR-ROM
.byte $00             ; mapper 0, horizontal mirroring
.byte $00
.byte $00,$00,$00,$00,$00,$00,$00,$00

.segment "ZEROPAGE"
frame_ready: .res 1
buttons:     .res 1
button_mask: .res 1
player_x:    .res 1
player_y:    .res 1
player_vy:   .res 1
player_grounded: .res 1

.segment "CODE"
.proc reset
 sei
 cld
 ldx #$40
 stx $4017
 ldx #$FF
 txs
 inx
 stx $2000
 stx $2001
 stx $4010

 ; Wait for two vblanks before touching PPU memory.
 bit $2002
@wait1: bit $2002
 bpl @wait1
@wait2: bit $2002
 bpl @wait2

 ; Clear RAM and OAM buffer.
 lda #$00
 ldx #$00
@clear_ram:
 sta $0000,x
 sta $0100,x
 sta $0200,x
 sta $0300,x
 sta $0400,x
 sta $0500,x
 sta $0600,x
 sta $0700,x
 inx
 bne @clear_ram

 ; Initialize player state. Ground is at scanline 224, character is 32 high.
 lda #64
 sta player_x
 lda #192
 sta player_y
 lda #$00
 sta player_vy
 lda #$01
 sta player_grounded

 ; Clear the nametable and attribute table.
 bit $2002
 lda #$20
 sta $2006
 lda #$00
 sta $2006
 ldx #$04
 ldy #$00
 lda #$00
@clear_nametable:
 sta $2007
 iny
 bne @clear_nametable
 dex
 bne @clear_nametable

 ; Put two rows of ground at the bottom of the screen.
 bit $2002
 lda #$23
 sta $2006
 lda #$80
 sta $2006
 lda #$01
 ldx #$40
@ground_row:
 sta $2007
 dex
 bne @ground_row

 ; Background and sprite palettes. Every sprite tile uses one of three palettes.
 bit $2002
 lda #$3F
 sta $2006
 lda #$00
 sta $2006
 ldx #$00
@write_palette:
 lda palette_data,x
 sta $2007
 inx
 cpx #$20
 bne @write_palette

 ; PPUADDR also updates the temporary scroll address. Reset X/Y scroll.
 lda #$00
 sta $2005
 sta $2005

 jsr update_oam

 ; Enable NMI, background, and sprites. Background table is at $2000.
 lda #$80
 sta $2000
 lda #$1E
 sta $2001

@main_loop:
 lda frame_ready
 beq @main_loop
 lda #$00
 sta frame_ready
 jsr read_controller
 jsr move_player
 jsr update_oam
 jmp @main_loop
.endproc

.proc read_controller
 lda #$01
 sta $4016
 lda #$00
 sta $4016
 lda #$00
 sta buttons
 lda #$01
 sta button_mask
 ldx #$08
@read:
 lda $4016
 and #$01
 beq @next
 lda buttons
 ora button_mask
 sta buttons
@next:
 asl button_mask
 dex
 bne @read
 rts
.endproc

.proc move_player
 ; Left and right move one pixel. Holding A doubles horizontal speed.
 lda buttons
 and #$40
 beq @check_right
 lda buttons
 and #$01
 beq @left_one
 lda player_x
 beq @check_right
 dec player_x
 dec player_x
 jmp @check_right
@left_one:
 lda player_x
 beq @check_right
 dec player_x

@check_right:
 lda buttons
 and #$80
 beq @jump_check
 lda buttons
 and #$01
 beq @right_one
 lda player_x
 cmp #$EE
 bcs @jump_check
 inc player_x
 inc player_x
 jmp @jump_check
@right_one:
 lda player_x
 cmp #$EF
 bcs @jump_check
 inc player_x

@jump_check:
 lda buttons
 and #$01
 beq @gravity
 lda player_grounded
 beq @gravity
 lda #$FA             ; initial upward speed -6 pixels/frame
 sta player_vy
 lda #$00
 sta player_grounded

@gravity:
 lda player_grounded
 bne @done
 inc player_vy         ; gravity +1 pixel/frame
 clc
 lda player_y
 adc player_vy
 sta player_y
 cmp #$C0              ; land at y=192
 bcc @done
 lda #$C0
 sta player_y
 lda #$00
 sta player_vy
 lda #$01
 sta player_grounded
@done:
 rts
.endproc

.proc update_oam
 ; OAM contains eight 8x8 sprites in a 2-column by 4-row metasprite.
 ; OAM Y coordinates are one line above the visible screen position.
 lda player_y
 sec
 sbc #$01
 sta $0200
 lda #$02
 sta $0201
 lda oskar_palette_attrs+0
 sta $0202
 lda player_x
 sta $0203

 lda player_y
 sec
 sbc #$01
 sta $0204
 lda #$03
 sta $0205
 lda oskar_palette_attrs+1
 sta $0206
 lda player_x
 clc
 adc #$08
 sta $0207

 lda player_y
 clc
 adc #$07
 sta $0208
 lda #$04
 sta $0209
 lda oskar_palette_attrs+2
 sta $020A
 lda player_x
 sta $020B

 lda player_y
 clc
 adc #$07
 sta $020C
 lda #$05
 sta $020D
 lda oskar_palette_attrs+3
 sta $020E
 lda player_x
 clc
 adc #$08
 sta $020F

 lda player_y
 clc
 adc #$0F
 sta $0210
 lda #$06
 sta $0211
 lda oskar_palette_attrs+4
 sta $0212
 lda player_x
 sta $0213

 lda player_y
 clc
 adc #$0F
 sta $0214
 lda #$07
 sta $0215
 lda oskar_palette_attrs+5
 sta $0216
 lda player_x
 clc
 adc #$08
 sta $0217

 lda player_y
 clc
 adc #$17
 sta $0218
 lda #$08
 sta $0219
 lda oskar_palette_attrs+6
 sta $021A
 lda player_x
 sta $021B

 lda player_y
 clc
 adc #$17
 sta $021C
 lda #$09
 sta $021D
 lda oskar_palette_attrs+7
 sta $021E
 lda player_x
 clc
 adc #$08
 sta $021F
 rts
.endproc

.proc nmi
 pha
 txa
 pha
 lda #$02
 sta $4014             ; OAM DMA from $0200 during vblank
 lda #$01
 sta frame_ready
 pla
 tax
 pla
 rti
.endproc

.proc irq
 rti
.endproc

.segment "RODATA"
palette_data:
.byte $0F,$21,$1A,$17, $0F,$0F,$0F,$0F
.byte $0F,$0F,$0F,$0F, $0F,$0F,$0F,$0F

.include "nes_assets.inc"

.segment "VECTORS"
.word nmi, reset, irq

.segment "CHARS"
.incbin "build/nes_chr.bin"
