export interface Word {
  english: string;
  arabic: string;
}

export interface Question {
  question: string;
  options?: string[];
  answer: string;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  duration: string;
  vocabulary: Word[];
  questions: Question[];
}

export interface Unit {
  id: number;
  title: string;
  description: string;
  lessons: Lesson[];
}

export const UNITS: Unit[] = [10, 11, 12].map((unitId) => {
  return {
    id: unitId,
    title: `Unit ${unitId}`,
    description: `Technical specialization course for Unit ${unitId}.`,
    lessons: Array.from({ length: 8 }, (_, j) => {
      const lessonId = j + 1;
      let vocabulary: Word[] = [];
      let questions: Question[] = [];

      if (unitId === 11 && lessonId === 1) {
        questions = [
          { question: "What is the primary function of a frame around an opening in a partition wall?", options: ["a) To support the partition structure", "b) To provide insulation", "c) To enable passage of services", "d) To provide aesthetic finishing"], answer: "a) To support the partition structure" },
          { question: "The most common material used for door frames is:", options: ["a) PVC", "b) Timber", "c) Steel", "d) Concrete"], answer: "b) Timber" },
          { question: "What is used to support the header of a door frame?", options: ["a) King stud", "b) Cripple stud", "c) Jack stud (Trimmer)", "d) Header stud"], answer: "c) Jack stud (Trimmer)" },
          { question: "What is the role of a sill in window frames?", options: ["a) To hold the door handle", "b) To support the window at the bottom", "c) To connect the door and window", "d) To provide stability to the studs"], answer: "b) To support the window at the bottom" },
          { question: "Which materials are commonly used for window frames in partition walls?", options: ["a) Timber, aluminum, or uPVC", "b) Concrete only", "c) Gypsum board only", "d) Sand and cement"], answer: "a) Timber, aluminum, or uPVC" },
          { question: "The most common framing technique in drywall is:", options: ["a) Pre-fabricated framing", "b) Timber framing", "c) Steel framing", "d) Reinforced framing"], answer: "b) Timber framing" },
          { question: "What material is used for reinforced framing in openings?", options: ["a) Timber", "b) Steel or galvanized metal", "c) Concrete", "d) Plastic"], answer: "b) Steel or galvanized metal" },
          { question: "What must always be checked before making an opening in a partition wall?", options: ["a) Material color", "b) Position and size of the opening", "c) Type of paint", "d) Floor finish"], answer: "b) Position and size of the opening" },
          { question: "King studs run full height on either side of an opening.", options: ["a) True", "b) False", "c) Only for doors", "d) Only for windows"], answer: "a) True" },
          { question: "Jack studs support the header in a partition frame.", options: ["a) True", "b) False", "c) Only for windows", "d) Only for doors"], answer: "a) True" },
          { question: "A sill is a horizontal support used for door openings only.", options: ["a) True", "b) False", "c) For windows too", "d) None of the above"], answer: "b) False" },
          { question: "Pre-fabricated frames are commonly used for windows in masonry walls.", options: ["a) True", "b) False", "c) Only for doors", "d) Rarely"], answer: "b) False" },
          { question: "Framing around openings is necessary for structural stability and ease of installation.", options: ["a) True", "b) False", "c) Only for heavy doors", "d) Only for large windows"], answer: "a) True" },
          { question: "Cripple studs are installed above or below a header or sill.", options: ["a) True", "b) False", "c) Only above", "d) Only below"], answer: "a) True" },
          { question: "Vertical member forming the frame, running the full height on both sides of the opening.", options: ["a) Jack stud", "b) King stud", "c) Header", "d) Sill"], answer: "b) King stud" },
          { question: "Horizontal member placed over the opening to transfer loads.", options: ["a) Sill", "b) King stud", "c) Header (lintel)", "d) Cripple stud"], answer: "c) Header (lintel)" },
          { question: "Vertical support placed beside an opening to carry the load from the header.", options: ["a) King stud", "b) Cripple stud", "c) Sill", "d) Jack Stud"], answer: "d) Jack Stud" },
          { question: "Which of these are types of frames used around openings in partition walls?", options: ["a) Timber frame, Metal frame", "b) Concrete, Plastic frame", "c) Glass, Paper frame", "d) None"], answer: "a) Timber frame, Metal frame" },
          { question: "What is the first step in framing a door opening?", options: ["a) Installing the header", "b) Installing the sill", "c) Marking the dimensions and layout", "d) Mounting hinges"], answer: "c) Marking the dimensions and layout" },
          { question: "Which of these are tools needed for framing an opening in a drywall partition?", options: ["a) Paintbrush, Roller", "b) Tape measure, Spirit level", "c) Saw, Hammer only", "d) Glue, Nails only"], answer: "b) Tape measure, Spirit level" }
        ];
      }

      if (unitId === 11 && lessonId === 2) {
        questions = [
          { question: "The primary purpose of calculating work quantities and budgets is to:", options: ["a) Minimize construction speed", "b) Ensure accurate project costs and material requirements", "c) Maximize the cost of the partitioning work", "d) Provide aesthetic value"], answer: "b) Ensure accurate project costs and material requirements" },
          { question: "Which material is most commonly used for drywall partitions?", options: ["a) Timber", "b) Metal studs with gypsum boards", "c) Concrete blocks", "d) Insulated foam panels"], answer: "b) Metal studs with gypsum boards" },
          { question: "The measurement unit used for calculating the partition wall area is:", options: ["a) m² (square meters)", "b) m³ (cubic meters)", "c) kg (kilograms)", "d) pcs (pieces)"], answer: "a) m² (square meters)" },
          { question: "When calculating the cost of partitions, the primary costs considered are:", options: ["a) Material and labor costs", "b) Only labor costs", "c) Site maintenance costs", "d) Advertising and marketing costs"], answer: "a) Material and labor costs" },
          { question: "What is typically used for jointing in drywall partitions?", options: ["a) Cement", "b) Joint compound and tape", "c) Wood glue", "d) Concrete adhesive"], answer: "b) Joint compound and tape" },
          { question: "When estimating the quantity of gypsum boards for a partition, which factor should be considered?", options: ["a) The width of the boards", "b) The cost of the gypsum boards", "c) The area to be covered with gypsum boards", "d) The number of screws used"], answer: "c) The area to be covered with gypsum boards" },
          { question: "What is the formula to calculate the wall area?", options: ["a) Length × Height × Thickness", "b) Length × Width × Height", "c) Length × Height", "d) Length + Height"], answer: "c) Length × Height" },
          { question: "The purpose of including a waste factor in the calculation is to account for:", options: ["a) Overestimation of labor costs", "b) Breakages, cuts, and material losses", "c) Delays in construction", "d) Unexpected rain delays"], answer: "b) Breakages, cuts, and material losses" },
          { question: "Drywall partitions are the most cost-effective and commonly used in residential buildings.", options: ["a) True", "b) False"], answer: "a) True" },
          { question: "Material costs for partitions include the cost of insulation and framing.", options: ["a) True", "b) False"], answer: "a) True" },
          { question: "A higher waste factor typically reduces the overall material cost.", options: ["a) True", "b) False"], answer: "b) False" },
          { question: "Masonry partitions are quicker and cheaper to install than drywall partitions.", options: ["a) True", "b) False"], answer: "b) False" },
          { question: "The budget formula includes direct, indirect, and contingency costs.", options: ["a) True", "b) False"], answer: "a) True" },
          { question: "Labor costs are calculated per square meter of partition wall installed.", options: ["a) True", "b) False"], answer: "a) True" },
          { question: "The part of the wall that is measured excluding openings for doors and windows.", options: ["a) Gross wall area", "b) Total wall area", "c) Net wall area", "d) Partition area"], answer: "c) Net wall area" },
          { question: "The cost of the material itself, excluding overhead or transport costs.", options: ["a) Indirect cost", "b) Contingency", "c) Direct cost", "d) Labor cost"], answer: "c) Direct cost" },
          { question: "The portion of the construction cost that accounts for unexpected expenses like material waste or price fluctuations.", options: ["a) Material waste", "b) Contingency", "c) Labor cost", "d) Overhead"], answer: "b) Contingency" },
          { question: "Mention two components that are included in the material cost of partitions.", options: ["a) Gypsum boards, metal studs", "b) Chairs, tables", "c) Paint, brushes", "d) None"], answer: "a) Gypsum boards, metal studs" },
          { question: "What is the typical rate for drywall installation per square meter?", options: ["a) $1-$2", "b) $20-$30", "c) $8-$12", "d) $100-$150"], answer: "c) $8–$12 per m²" }
        ];
      }

      if (unitId === 11 && lessonId === 3) {
        questions = [
          { question: "Mortar is mainly used to:", options: ["a) Paint masonry units", "b) Join masonry units together", "c) Replace reinforcement bars", "d) Reduce wall height"], answer: "b) Join masonry units together" },
          { question: "Which mortar component improves plasticity and water retention?", options: ["a) Cement", "b) Lime", "c) Sand", "d) Stone dust"], answer: "b) Lime" },
          { question: "Which mortar type is commonly used for high load-bearing walls and foundations?", options: ["a) Type O", "b) Type N", "c) Type S", "d) Type M"], answer: "d) Type M" },
          { question: "Which mortar type is suitable for interior non-load-bearing walls?", options: ["a) Type M", "b) Type S", "c) Type O", "d) Type K"], answer: "c) Type O" },
          { question: "A common cement mortar ratio for external walls is:", options: ["a) 1:3", "b) 1:4", "c) 1:6", "d) 1:8"], answer: "b) 1:4" },
          { question: "Which mortar is made of cement, lime, sand, and water?", options: ["a) Cement mortar", "b) Lime mortar", "c) Composite mortar", "d) Gypsum mortar"], answer: "c) Composite mortar" },
          { question: "Masonry cement mortar is often used because it is:", options: ["a) Weak and unstable", "b) Pre-blended and convenient", "c) Made without sand", "d) Used only for plastering"], answer: "b) Pre-blended and convenient" },
          { question: "Mortar should generally be used within:", options: ["a) 30 minutes", "b) 1 hour", "c) 2 hours", "d) 24 hours"], answer: "c) 2 hours" },
          { question: "Cement provides the binding strength in mortar.", options: ["a) True", "b) False"], answer: "a) True" },
          { question: "Sand is added to increase shrinkage in mortar.", options: ["a) True", "b) False"], answer: "b) False" },
          { question: "Too much water weakens mortar and may cause shrinkage cracks.", options: ["a) True", "b) False"], answer: "a) True" },
          { question: "Sharp, well-graded sand is preferred for mortar mixing.", options: ["a) True", "b) False"], answer: "a) True" },
          { question: "Re-tempering stiffened mortar with excess water is good practice.", options: ["a) True", "b) False"], answer: "b) False" },
          { question: "Over-mixing mortar can introduce excess air and weaken it.", options: ["a) True", "b) False"], answer: "a) True" },
          { question: "Mortar made from cement, sand, and water only.", options: ["a) Cement mortar", "b) Lime mortar", "c) Composite mortar", "d) Gypsum mortar"], answer: "a) Cement mortar" },
          { question: "Mortar made from lime, sand, and water.", options: ["a) Cement mortar", "b) Lime mortar", "c) Composite mortar", "d) Gypsum mortar"], answer: "b) Lime mortar" },
          { question: "Test used to check if mortar holds its shape but is still workable.", options: ["a) Slump test", "b) Compressive test", "c) Shrinkage test", "d) Moisture test"], answer: "a) Slump test" },
          { question: "Mention two common mortar components.", options: ["a) Cement, lime", "b) Stone, brick", "c) Wood, glue", "d) None"], answer: "a) Cement, lime" },
          { question: "List two common mistakes in mortar mixing.", options: ["a) Too much water, skipping lime", "b) Using good sand, mixing properly", "c) Proper measurements, small batches", "d) None"], answer: "a) Too much water, skipping lime" },
          { question: "State one tip for good site practice when mixing mortar.", options: ["a) Measure materials with a standard box/gauge", "b) Mix large batches that last all day", "c) Let the mortar dry out", "d) Use re-tempered mortar"], answer: "a) Measure materials with a standard box/gauge" }
        ];
      }

      if (unitId === 11 && lessonId === 4) {
        questions = [
          { question: "Partition walls in interior construction are usually:", options: ["a) Load-bearing walls", "b) Non-load-bearing walls", "c) Foundations", "d) Roof structures"], answer: "b) Non-load-bearing walls" },
          { question: "Which of the following is a material estimated for gypsum board partitions?", options: ["a) Metal studs and tracks", "b) Reinforcement bars only", "c) Roof tiles", "d) Concrete beams"], answer: "a) Metal studs and tracks" },
          { question: "The first general step in quantity estimation is:", options: ["a) Painting the partition", "b) Measuring partition dimensions", "c) Installing the frame", "d) Mixing mortar"], answer: "b) Measuring partition dimensions" },
          { question: "A standard gypsum board sheet of 1.2 m × 2.4 m covers:", options: ["a) 1.44 m²", "b) 2.40 m²", "c) 2.88 m²", "d) 3.60 m²"], answer: "c) 2.88 m²" },
          { question: "Typical hollow block quantity per square meter is:", options: ["a) 8 blocks/m²", "b) 10 blocks/m²", "c) 12.5 blocks/m²", "d) 20 blocks/m²"], answer: "c) 12.5 blocks/m²" },
          { question: "Typical stud spacing in gypsum partitions is:", options: ["a) 100 mm or 200 mm", "b) 400 mm or 600 mm", "c) 800 mm or 1000 mm", "d) 1200 mm only"], answer: "b) 400 mm or 600 mm" },
          { question: "Which factor should always be added to material quantities?", options: ["a) Tax only", "b) Wastage allowance", "c) Paint thickness", "d) Color allowance"], answer: "b) Wastage allowance" },
          { question: "Drywall screws are typically estimated at:", options: ["a) 5–10 screws/m²", "b) 10–15 screws/m²", "c) 25–30 screws/m²", "d) 50–60 screws/m²"], answer: "c) 25–30 screws/m²" },
          { question: "Quantity estimation helps in budget planning and procurement.", options: ["a) True", "b) False"], answer: "a) True" },
          { question: "Openings such as doors and windows should be ignored in calculations.", options: ["a) True", "b) False"], answer: "b) False" },
          { question: "Masonry partitions may need cement and sand for mortar.", options: ["a) True", "b) False"], answer: "a) True" },
          { question: "Wooden partitions may use plywood or MDF panels.", options: ["a) True", "b) False"], answer: "a) True" },
          { question: "Joint compound is used in gypsum board partitions.", options: ["a) True", "b) False"], answer: "a) True" },
          { question: "Glass partitions may require aluminum or wooden frames.", options: ["a) True", "b) False"], answer: "a) True" },
          { question: "The total wall area after deducting doors and windows.", options: ["a) Gross wall area", "b) Total wall area", "c) Net wall area", "d) Partition area"], answer: "c) Net wall area" },
          { question: "Horizontal members fixed to the floor and ceiling in drywall partitions.", options: ["a) King studs", "b) Tracks", "c) Header", "d) Sill"], answer: "b) Tracks" },
          { question: "Additional vertical studs required around doors or windows.", options: ["a) King studs / cripple studs", "b) Tracks", "c) Header", "d) Sill"], answer: "a) King studs / cripple studs" },
          { question: "Mention two materials estimated in masonry partitions.", options: ["a) Bricks or blocks; cement/sand/plaster", "b) Chairs, tables", "c) Paint, brushes", "d) None"], answer: "a) Bricks or blocks; cement/sand/plaster" },
          { question: "List two materials estimated in wooden partitions.", options: ["a) Timber studs/rails; plywood/panels", "b) Concrete, Steel", "c) Plastic, Glass", "d) None"], answer: "a) Timber studs/rails; plywood/panels" },
          { question: "State one reason why quantity estimation is important before construction.", options: ["a) Budget planning/procurement", "b) Painting ease", "c) Choosing wall color", "d) None"], answer: "a) Budget planning/procurement" }
        ];
      }

      if (unitId === 11 && lessonId === 5) {
        questions = [
          { question: "Which type of joint is designed to accommodate movement due to temperature and humidity changes?", options: ["a) Butt joint", "b) Control joint", "c) Corner joint", "d) Mortar joint"], answer: "b) Control joint" },
          { question: "Which joint is formed where two wall sections meet at a 90-degree angle inside a room?", options: ["a) Butt joint", "b) Control joint", "c) Inside corner joint", "d) Slip joint"], answer: "c) Inside corner joint" },
          { question: "Outside corners in drywall partitions often require:", options: ["a) Glass wool", "b) Corner beads", "c) Mortar", "d) Cavity ties"], answer: "b) Corner beads" },
          { question: "Which joint is used in earthquake-prone areas to allow significant movement?", options: ["a) Expansion joint", "b) Seismic joint", "c) Butt joint", "d) Flush joint"], answer: "b) Seismic joint" },
          { question: "A slip joint is mainly used to:", options: ["a) Increase wall thickness", "b) Allow movement between partition and structural elements", "c) Replace insulation", "d) Fix plasterboard directly"], answer: "b) Allow movement between partition and structural elements" },
          { question: "Which material is commonly used as a flexible filler in movement joints?", options: ["a) Concrete", "b) Silicone", "c) Brick dust", "d) Timber"], answer: "b) Silicone" },
          { question: "Which insulation material is known for both sound and thermal insulation and is fire-resistant?", options: ["a) Acoustic foam", "b) Mineral wool", "c) Cellulose only", "d) Plywood"], answer: "b) Mineral wool" },
          { question: "Which method is commonly used when rigid insulation boards are glued directly to the existing wall?", options: ["a) Stud wall insulation", "b) Direct wall insulation", "c) Batten wall insulation", "d) Cavity wall insulation"], answer: "b) Direct wall insulation" },
          { question: "Butt joints connect the ends of two materials placed side by side.", options: ["a) True", "b) False"], answer: "a) True" },
          { question: "Expansion joints are used to prevent cracking caused by movement.", options: ["a) True", "b) False"], answer: "a) True" },
          { question: "Slip joints are commonly filled with rigid concrete.", options: ["a) True", "b) False"], answer: "b) False" },
          { question: "Fiberglass batts are a common material for internal wall insulation.", options: ["a) True", "b) False"], answer: "a) True" },
          { question: "Spray foam can provide both insulation and air sealing.", options: ["a) True", "b) False"], answer: "a) True" },
          { question: "Proper sealing of joints can reduce sound leakage between rooms.", options: ["a) True", "b) False"], answer: "a) True" },
          { question: "Joint used where two wall sections meet without interlocking.", options: ["a) Control joint", "b) Inside corner joint", "c) Butt joint", "d) Seismic joint"], answer: "c) Butt joint" },
          { question: "Horizontal or vertical joint that allows walls to expand and contract.", options: ["a) Expansion joint / movement joint", "b) Slip joint", "c) Butt joint", "d) Seismic joint"], answer: "a) Expansion joint / movement joint" },
          { question: "Natural insulation material that is breathable, fireproof, and dampens sound.", options: ["a) Sheep wool", "b) Mineral wool", "c) Spray foam", "d) Fiberglass"], answer: "a) Sheep wool" },
          { question: "Mention two benefits of joints in partition walls.", options: ["a) Prevent cracking; maintain structural integrity", "b) Increase weight; reduce aesthetic value", "c) Use more material; increase cost", "d) None"], answer: "a) Prevent cracking; maintain structural integrity" },
          { question: "List two materials used in insulating internal walls.", options: ["a) Fiberglass batts, mineral wool", "b) Concrete, bricks", "c) Paint, varnish", "d) None"], answer: "a) Fiberglass batts, mineral wool" },
          { question: "Mention one jointing method that helps reduce sound transfer between rooms.", options: ["a) Staggered stud jointing method", "b) Simple butt joint", "c) Rigid concrete joint", "d) None"], answer: "a) Staggered stud jointing method" }
        ];
      }

      if (unitId === 11 && lessonId === 6) {
        questions = [
          { question: "Studs in partition walls are mainly:", options: ["a) Decorative finishes", "b) Vertical framing members", "c) Insulation materials", "d) Horizontal framing members"], answer: "b) Vertical framing members" },
          { question: "Typical stud spacing in partition walls is:", options: ["a) 250 mm or 300 mm", "b) 800 mm or 1000 mm", "c) 400 mm or 600 mm", "d) 100 mm or 200 mm"], answer: "c) 400 mm or 600 mm" },
          { question: "In drywall partitions, the floor and ceiling members are usually:", options: ["a) U-shaped tracks", "b) C-shaped studs", "c) Brick lintels", "d) Timber beams"], answer: "a) U-shaped tracks" },
          { question: "Which tool is commonly used to check stud alignment?", options: ["a) Paint brush", "b) Trowel", "c) Sandpaper", "d) Spirit level"], answer: "d) Spirit level" },
          { question: "In drywall openings, reinforcement is commonly done using:", options: ["a) Mortar joints only", "b) Corner beads only", "c) Double studs and headers", "d) Single stud only"], answer: "c) Double studs and headers" },
          { question: "In masonry partitions, studs may be used mainly for:", options: ["a) Replacing mortar", "b) Decorative painting", "c) Carrying the whole wall load", "d) Supporting fixtures or finishes"], answer: "d) Supporting fixtures or finishes" },
          { question: "In wooden frame partitions, the bottom horizontal member is called:", options: ["a) Header", "b) Sill plate", "c) Corner bead", "d) Cripple stud"], answer: "b) Sill plate" },
          { question: "Which of the following is used for cutting metal studs?", options: ["a) Tin snips", "b) Taping knife", "c) Putty knife", "d) Chisel"], answer: "a) Tin snips" },
          { question: "Studs must be securely fixed at both the top and bottom.", options: ["a) True", "b) False"], answer: "a) True" },
          { question: "Openings in partition walls do not need reinforcement.", options: ["a) True", "b) False"], answer: "b) False" },
          { question: "Corner connections help maintain wall stability and alignment.", options: ["a) True", "b) False"], answer: "a) True" },
          { question: "Acoustic sealant is never used at drywall contact points.", options: ["a) True", "b) False"], answer: "b) False" },
          { question: "Wooden frame corners may use double or triple studs.", options: ["a) True", "b) False"], answer: "a) True" },
          { question: "Anchor points are decorative elements only.", options: ["a) True", "b) False"], answer: "b) False" },
          { question: "Vertical framing member that forms the wall skeleton.", options: ["a) Track", "b) Sill plate", "c) Stud", "d) Anchor point"], answer: "c) Stud" },
          { question: "Horizontal member fixed to the floor in a wooden frame partition.", options: ["a) Track", "b) Sill plate", "c) Stud", "d) Header"], answer: "b) Sill plate" },
          { question: "Location where the partition is mechanically fixed to the main structure.", options: ["a) Track", "b) Stud", "c) Anchor point", "d) Sill plate"], answer: "c) Anchor point" },
          { question: "Mention two functions of corner connections in partition walls.", options: ["a) Ensure continuity and stability", "b) Decorative painting", "c) Replace reinforcement", "d) None"], answer: "a) Ensure continuity and stability" },
          { question: "List two tools used for installing studs in drywall partitions.", options: ["a) Tape measure, spirit level", "b) Paint brush, trowel", "c) Sandpaper, chisel", "d) None"], answer: "a) Tape measure, spirit level" },
          { question: "Mention one anchoring method used in masonry partitions.", options: ["a) Expansion bolts", "b) Painting", "c) Sanding", "d) None"], answer: "a) Expansion bolts" }
        ];
      }

      if (unitId === 11 && lessonId === 7) {
        questions = [
          { question: "The main purpose of control joints in walls is to:", options: ["a) replace mortar joints", "b) decorate the wall", "c) reduce cracking caused by movement", "d) increase wall weight"], answer: "c) reduce cracking caused by movement" },
          { question: "Which joint is formed where two drywall sheet ends meet?", options: ["a) Butt joint", "b) Corner joint", "c) Expansion joint", "d) Slip joint"], answer: "a) Butt joint" },
          { question: "Which joint is used where two walls meet at 90°?", options: ["a) Wall tie joint", "b) Mortar joint", "c) Control joint", "d) Corner joint"], answer: "d) Corner joint" },
          { question: "A typical gap for expansion or slip joints is:", options: ["a) 40–50 mm", "b) 10–20 mm", "c) 1–2 mm", "d) 3–5 mm"], answer: "b) 10–20 mm" },
          { question: "Which material is commonly used to fill movement joints?", options: ["a) Flexible sealant", "b) Concrete", "c) Gypsum board", "d) Timber studs"], answer: "a) Flexible sealant" },
          { question: "Wall ties are mainly used to:", options: ["a) replace plaster", "b) decorate the wall", "c) measure joint thickness", "d) connect two walls so they act together"], answer: "d) connect two walls so they act together" },
          { question: "Typical wall tie spacing is:", options: ["a) 1000 mm vertical and 1500 mm horizontal", "b) 300 mm vertical and 600 mm horizontal", "c) 450 mm vertical and 900 mm horizontal", "d) 100 mm vertical and 200 mm horizontal"], answer: "c) 450 mm vertical and 900 mm horizontal" },
          { question: "The main purpose of spacers in walls is to:", options: ["a) prevent painting", "b) keep joints even and aligned", "c) increase wall thickness only", "d) replace joint compound"], answer: "b) keep joints even and aligned" },
          { question: "Control joints should not be skipped near openings.", options: ["a) True", "b) False"], answer: "a) True" },
          { question: "Reinforcement should continue through an expansion joint.", options: ["a) True", "b) False"], answer: "b) False" },
          { question: "Butt joints need tape, mud, feathering, and sanding.", options: ["a) True", "b) False"], answer: "a) True" },
          { question: "Mortar can safely bridge an expansion or slip gap.", options: ["a) True", "b) False"], answer: "b) False" },
          { question: "Mortar joints in brickwork are commonly about 10 mm thick.", options: ["a) True", "b) False"], answer: "a) True" },
          { question: "Acoustic spacers increase vibration transmission.", options: ["a) True", "b) False"], answer: "b) False" },
          { question: "A planned connection or separation in the wall used to control movement.", options: ["a) Spacer", "b) Joint", "c) Stud", "d) Track"], answer: "b) Joint" },
          { question: "A temporary or permanent piece used to keep a required gap or thickness.", options: ["a) Spacer", "b) Joint", "c) Stud", "d) Track"], answer: "a) Spacer" },
          { question: "A movement joint used to allow two wall parts to move without bonding together.", options: ["a) Butt joint", "b) Corner joint", "c) Slip joint", "d) Expansion joint"], answer: "c) Slip joint" },
          { question: "Mention two important purposes of joints in walls.", options: ["a) Prevent cracking; allow movement", "b) Replace insulation", "c) Decorative finish", "d) None"], answer: "a) Prevent cracking; allow movement" },
          { question: "List two common materials used in expansion or control joints.", options: ["a) Backer rod, flexible sealant", "b) Concrete, brick", "c) Paint, varnish", "d) None"], answer: "a) Backer rod, flexible sealant" },
          { question: "Mention two common mistakes to avoid when forming joints and spacers.", options: ["a) Wrong joint spacing; skipping joints near openings", "b) Correct spacing; proper sealing", "c) Using good materials", "d) None"], answer: "a) Wrong joint spacing; skipping joints near openings" }
        ];
      }

      if (unitId === 11 && lessonId === 8) {
        questions = [
          { question: "The final stage that directly affects aesthetics, durability, and performance of partition walls is:", options: ["a) Reinforcement", "b) Framing", "c) Finishing work", "d) Excavation"], answer: "c) Finishing work" },
          { question: "According to the lesson, the flatness tolerance for drywall is:", options: ["a) ±3 mm over 1.5 m straightedge", "b) ±10 mm over 2 m straightedge", "c) ±5 mm over 3 m straightedge", "d) ±1 mm over 1 m"], answer: "a) ±3 mm over 1.5 m straightedge" },
          { question: "The maximum vertical deviation for plumb is:", options: ["a) 5 mm per 3 m height", "b) 2 mm per 2 m height", "c) 1 mm per 1 m height", "d) 3 mm per 3 m height"], answer: "d) 3 mm per 3 m height" },
          { question: "External corners in drywall are usually protected with:", options: ["a) Wall ties", "b) Corner beads", "c) Mesh tape only", "d) Slip joints"], answer: "b) Corner beads" },
          { question: "For drywall partitions, screw heads should be:", options: ["a) Removed after fixing", "b) Left uncovered", "c) Set just below the surface and covered", "d) Protruding from the surface"], answer: "c) Set just below the surface and covered" },
          { question: "A systematic inspection checklist helps mainly to:", options: ["a) Prevent costly rework", "b) Increase wall weight", "c) Reduce wall height", "d) Replace specifications"], answer: "a) Prevent costly rework" },
          { question: "The correct tool used to check flatness is:", options: ["a) Hammer", "b) Trowel", "c) Plumb bob", "d) Straightedge"], answer: "d) Straightedge" },
          { question: "A good technical report should be:", options: ["a) Based on opinion only", "b) Clear, factual, and structured", "c) Written without photos", "d) Informal and brief only"], answer: "b) Clear, factual, and structured" },
          { question: "Finishing quality should be checked only after painting is complete.", options: ["a) True", "b) False"], answer: "b) False" },
          { question: "Drywall joints should be fully taped and embedded in joint compound.", options: ["a) True", "b) False"], answer: "a) True" },
          { question: "Masonry mortar joints may be left partially unfilled to save material.", options: ["a) True", "b) False"], answer: "b) False" },
          { question: "Timber moisture content should be controlled to avoid warping.", options: ["a) True", "b) False"], answer: "a) True" },
          { question: "Inspection records do not need photos or signatures.", options: ["a) True", "b) False"], answer: "b) False" },
          { question: "Uneven paint absorption may result from poor primer application.", options: ["a) True", "b) False"], answer: "a) True" },
          { question: "Deviation of a wall from true vertical alignment.", options: ["a) Level", "b) Square", "c) Plumb", "d) Tolerance"], answer: "c) Plumb" },
          { question: "A document used to record inspection findings, defects, and compliance.", options: ["a) BOQ", "b) Technical report", "c) Contract", "d) Blueprint"], answer: "b) Technical report" },
          { question: "The stage of inspection carried out before construction starts.", options: ["a) Final inspection", "b) Pre-installation inspection", "c) Operational check", "d) None"], answer: "b) Pre-installation inspection" },
          { question: "Mention two common defects to look for when inspecting partition wall finishes.", options: ["a) Cracks, visible joints", "b) High cost, slow speed", "c) Decorative features", "d) None"], answer: "a) Cracks, visible joints" },
          { question: "List two tools used for quality checking of wall finishes.", options: ["a) Straightedge, plumb bob", "b) Paint, brush", "c) Hammer, nails", "d) None"], answer: "a) Straightedge, plumb bob" },
          { question: "Mention two items that should be included in a technical report on partition walls.", options: ["a) Findings, photos", "b) Personal opinions, informal remarks", "c) Advertising content", "d) None"], answer: "a) Findings, photos" }
        ];
      }


      return {
        id: `u${unitId}l${lessonId}`,
        title: `Lesson ${lessonId}`,
        description: `Description for Lesson ${lessonId}`,
        duration: "20 mins",
        vocabulary,
        questions
      };
    }),
  };
});
