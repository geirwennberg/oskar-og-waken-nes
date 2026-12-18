; Minimal iNES NROM-128 bootstrap. Rendering and gameplay are forthcoming.
.segment "HEADER"
.byte $4E,$45,$53,$1A ; iNES
.byte $01             ; 16 KiB PRG
.byte $01             ; 8 KiB CHR
.byte $00             ; mapper 0, horizontal mirroring
.byte $00
.byte $00,$00,$00,$00,$00,$00,$00,$00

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
 bit $2002
@wait1: bit $2002
 bpl @wait1
@wait2: bit $2002
 bpl @wait2
@loop: jmp @loop
.endproc

.proc nmi
 rti
.endproc
.proc irq
 rti
.endproc

.segment "VECTORS"
.word nmi, reset, irq

.segment "CHARS"
.res $2000, $00
