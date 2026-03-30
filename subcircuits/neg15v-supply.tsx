/**
 * @pcbpal subcircuit
 * @role Inverting -15V supply using LM2611 Cuk converter
 * @interface
 *   VBUS: 5V power input (from USB)
 *   GND: ground
 *   NEG15V: -15V regulated output
 */

export const Neg15vSupply = () => (
  <board width="40mm" height="30mm">
    {/* LM2611AMF - Inverting Cuk converter IC (SOT-23-5) */}
    <chip
      name="U6"
      manufacturerPartNumber="LM2611AMF"
      footprint="sot23_5"
      pinLabels={{
        pin1: "SW",
        pin2: "GND",
        pin3: "NFB",
        pin4: "SHDN",
        pin5: "VIN",
      }}
      schPinArrangement={{
        leftSide: {
          direction: "top-to-bottom",
          pins: ["VIN", "SHDN", "GND"],
        },
        rightSide: {
          direction: "top-to-bottom",
          pins: ["SW", "NFB"],
        },
      }}
      connections={{
        VIN: "net.VBUS",
        SHDN: "net.VBUS",
        GND: "net.GND",
        SW: "net.SW",
        NFB: "net.NFB",
      }}
    />

    {/* L3 - Input inductor: VBUS to SW node */}
    <inductor
      name="L3"
      inductance="22uH"
      footprint="1210"
      connections={{
        pin1: "net.VBUS",
        pin2: "net.SW",
      }}
    />

    {/* C19 - Cuk coupling capacitor: SW to node X (rated 50V, sees VIN+|VOUT|=20V) */}
    <capacitor
      name="C19"
      capacitance="1uF"
      footprint="0805"
      connections={{
        pin1: "net.SW",
        pin2: "net.X",
      }}
    />

    {/* D6 - Schottky diode: anode=GND, cathode=node X */}
    <diode
      name="D6"
      footprint="sod123"
      connections={{
        anode: "net.GND",
        cathode: "net.X",
      }}
    />

    {/* L4 - Output inductor: node X to -15V output */}
    <inductor
      name="L4"
      inductance="22uH"
      footprint="1210"
      connections={{
        pin1: "net.X",
        pin2: "net.NEG15V",
      }}
    />

    {/* CIN - Input bulk capacitor */}
    <capacitor
      name="CIN"
      capacitance="22uF"
      footprint="1206"
      connections={{
        pin1: "net.VBUS",
        pin2: "net.GND",
      }}
    />

    {/* CB - VIN pin bypass capacitor (place close to pin 5) */}
    <capacitor
      name="CB"
      capacitance="100nF"
      footprint="0402"
      connections={{
        pin1: "net.VBUS",
        pin2: "net.GND",
      }}
    />

    {/* COUT - Output capacitor (25V rated for -15V output) */}
    <capacitor
      name="COUT"
      capacitance="22uF"
      footprint="1206"
      connections={{
        pin1: "net.NEG15V",
        pin2: "net.GND",
      }}
    />

    {/* RFB1 - Upper feedback resistor: VOUT(-15V) to NFB */}
    <resistor
      name="RFB1"
      resistance="29.4k"
      footprint="0402"
      connections={{
        pin1: "net.NEG15V",
        pin2: "net.NFB",
      }}
    />

    {/* CFF - Feed-forward capacitor (parallel with RFB1) */}
    <capacitor
      name="CFF"
      capacitance="1nF"
      footprint="0402"
      connections={{
        pin1: "net.NEG15V",
        pin2: "net.NFB",
      }}
    />

    {/* RFB2 - Lower feedback resistor: NFB to GND */}
    {/* VOUT = -1.233 * (1 + RFB1/RFB2) = -1.233 * (1 + 29.4k/2.61k) = -15.1V */}
    <resistor
      name="RFB2"
      resistance="2.61k"
      footprint="0402"
      connections={{
        pin1: "net.NFB",
        pin2: "net.GND",
      }}
    />
  </board>
)

export default Neg15vSupply
