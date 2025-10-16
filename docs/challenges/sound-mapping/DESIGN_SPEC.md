# Sound Mapping Challenge - Complete Design Specification

## 🗺️ Challenge Overview

**Sound Mapping Master** teaches students about bird habitats, geographic distribution, and citizen science through interactive map-based learning. Students place bird sightings on a map, learn about habitat preferences, and understand how birds are distributed across different environments.

---

## 📚 Educational Goals

### Learning Objectives
1. **Geographic Awareness**: Understand where different birds live
2. **Habitat Recognition**: Identify preferred environments for each species
3. **Citizen Science**: Learn about bird observation and data collection
4. **Spatial Reasoning**: Connect bird sounds to physical locations
5. **Ecosystem Understanding**: Recognize habitat-species relationships

### Standards Alignment
- **NGSS**: Life Science - Ecosystems & Habitats
- **Geography**: Spatial thinking and map reading
- **Environmental Science**: Biodiversity and conservation
- **Data Science**: Observation and recording

---

## 🎮 Challenge Structure

### Phase 1: Habitat Introduction (Tutorial)
**Goal**: Learn about different habitats and the birds that live there

**Features**:
- Interactive habitat cards (Forest, Wetland, Urban, Grassland)
- Bird species associated with each habitat
- Environmental characteristics
- Audio samples from each habitat
- Visual habitat illustrations

**UI Elements**:
- Habitat selector cards with icons
- Bird preview cards
- Habitat description text
- "Explore Habitat" interactive button
- Navigation between habitats

### Phase 2: Practice Mapping (Learning Mode)
**Goal**: Place 6 bird sightings on a map based on audio cues (6 questions)

**Features**:
- Interactive map with clickable regions
- Listen to bird sound
- Select correct habitat zone on map
- Immediate feedback with explanation
- Visual markers for placed birds
- Score tracking

**Map Zones**:
- Forest (green)
- Wetland (blue)
- Urban (gray)
- Grassland (yellow)

**Difficulty**:
- Easy (2): Obvious habitat matches
- Medium (2): Multiple possible habitats
- Hard (2): Subtle environmental cues

### Phase 3: Citizen Scientist (Mastery)
**Goal**: Advanced mapping with multiple observations (8 locations)

**Features**:
- Timed mapping exercise (90 seconds total)
- Listen to bird sounds at different times/seasons
- Place markers with confidence ratings
- Environmental context clues (time of day, season)
- Bonus points for precise placement
- Limited audio plays (2 per bird)

**Advanced Elements**:
- Migration patterns
- Seasonal variations
- Time of day factors
- Habitat overlap zones

### Phase 4: Results & Conservation Report
**Goal**: Show mapping accuracy and conservation insights

**Features**:
- Overall mapping accuracy
- Habitat identification skills
- Conservation awareness score
- Bird distribution map visualization
- Downloadable field report
- Retry option

---

## 🎨 Visual Design

### Color Palette
- **Primary**: `#2C5530` (Forest Green)
- **Forest**: `#4CAF50` (Bright Green)
- **Wetland**: `#2196F3` (Blue)
- **Urban**: `#9E9E9E` (Gray)
- **Grassland**: `#FFC107` (Amber/Yellow)
- **Accent**: `#00BCD4` (Cyan - for markers)

### Typography
- **Headings**: `Fredoka` (friendly, educational)
- **Body**: `Poppins` (clean, readable)
- **Map Labels**: `Arial` (clear, geographic standard)

### Layout
- Immersive full-screen modal (matching other challenges)
- Top navigation bar with progress
- Large interactive map area (center)
- Side panel for instructions/info
- Smooth transitions between phases

---

## 🗺️ Interactive Map Features

### Map Design
- **Stylized illustration** (not realistic satellite)
- **4 distinct habitat zones**
- **Color-coded regions**
- **Clear boundaries**
- **Interactive hover effects**
- **Clickable zones**

### Zone Characteristics
**Forest Zone** (Green):
- Trees/woodland illustration
- Birds: Robin, Woodpecker, Blue Jay, Cardinal
- Features: Dense canopy, shade

**Wetland Zone** (Blue):
- Water/marsh illustration  
- Birds: Red-winged Blackbird, Goose, Dove (near water)
- Features: Water bodies, reeds

**Urban Zone** (Gray):
- Buildings/cityscape illustration
- Birds: Sparrow, Dove, Cardinal (adaptable)
- Features: Buildings, streets, parks

**Grassland Zone** (Yellow):
- Open fields illustration
- Birds: Sparrow, Goose, Dove
- Features: Open space, low vegetation

### Interactive Elements
- **Hover**: Highlight zone, show name
- **Click**: Place bird marker
- **Markers**: Animated pins with bird icons
- **Tooltips**: Show bird name and confidence
- **Zoom**: Optional zoom for detail

---

## 🦜 Bird-Habitat Mapping

### Primary Habitat Associations
1. **American Robin** → Forest (primary), Urban (secondary)
2. **Northern Cardinal** → Forest (primary), Urban (secondary)
3. **Mourning Dove** → Urban (primary), Grassland (secondary)
4. **House Sparrow** → Urban (primary), Grassland (secondary)
5. **Blue Jay** → Forest (primary)
6. **Red-winged Blackbird** → Wetland (primary)
7. **Downy Woodpecker** → Forest (primary)
8. **Common Raven** → Forest (primary), Grassland (secondary)
9. **Canada Goose** → Wetland (primary), Grassland (secondary)

### Educational Notes
Each placement includes:
- **Correct habitat**: Explanation of why this habitat
- **Habitat features**: What makes it suitable
- **Seasonal notes**: Migration or seasonal changes
- **Conservation tip**: How to help this species

---

## 📊 Progress & Scoring

### Progress Tracking
- Visual progress bar in header
- Phase indicators (1/4, 2/4, 3/4, 4/4)
- Map completion percentage
- Time tracking for mastery phase

### Scoring System
- **Habitat Introduction**: No score (educational only)
- **Practice Mapping**: 50 points per correct placement (max 300)
- **Citizen Scientist**: Variable points with bonuses:
  - Correct habitat: 50 points
  - Precision bonus: +25 if in exact zone
  - Speed bonus: +15 if under time
  - Confidence bonus: +10 for accurate confidence rating
- **Total Possible**: 900 points

### Performance Levels
- **Observer**: 0-300 points
- **Field Researcher**: 301-500 points
- **Habitat Specialist**: 501-650 points
- **Conservation Expert**: 651-800 points
- **Master Ecologist**: 801-900 points

---

## 🎓 Educational Features

### Habitat Education
- **Forest**: "Dense trees provide nesting sites and food"
- **Wetland**: "Water and reeds offer feeding and shelter"
- **Urban**: "Cities provide year-round food and shelter"
- **Grassland**: "Open areas ideal for ground feeders"

### Conservation Messages
- "Your observations help scientists track bird populations"
- "Habitat loss is the #1 threat to bird species"
- "You can help by creating bird-friendly spaces"
- "Citizen science makes a real difference"

### Learning Scaffolding
1. **Introduction**: Learn habitat characteristics
2. **Guided Practice**: Immediate feedback on placement
3. **Independent Application**: Timed mapping exercise
4. **Reflection**: Results with conservation context

---

## 💾 Technical Implementation

### File Structure
```
challenges/sound-mapping/
├── DESIGN_SPEC.md
├── sound-mapping.css
├── sound-mapping-v2.js
└── map-illustration.svg (embedded in code)
```

### Key Classes
- `SoundMappingV2`: Main challenge controller
- Manages state, phases, scoring, map interactions
- Handles bird placement and validation
- Generates map visualization
- Processes user clicks

### State Management
- `localStorage` for save/resume (cleared on exit)
- Bird placement history
- Habitat accuracy tracking
- Score calculation
- Performance metrics

### Map Implementation
- **SVG-based map** for scalability
- **Click detection** for zone selection
- **Marker placement** with animations
- **Hover effects** for interactivity
- **Responsive** to different screen sizes

---

## 🎯 Success Criteria

### For Students
✅ Understand bird-habitat relationships  
✅ Learn about different ecosystems  
✅ Practice spatial reasoning  
✅ Appreciate citizen science  

### For Teachers
✅ Aligns with geography and science standards  
✅ Provides meaningful habitat assessment  
✅ Offers detailed performance data  
✅ Engaging and interactive  

### For UX
✅ Intuitive map interaction  
✅ Beautiful, cohesive design  
✅ Smooth, professional animations  
✅ Responsive and performant  

---

## 🚀 Implementation Plan

1. ✅ Design specification complete
2. ⏳ Create CSS styling with map zones
3. ⏳ Implement JavaScript logic
4. ⏳ Build SVG map illustration
5. ⏳ Create bird placement system
6. ⏳ Test all functionality
7. ⏳ Integrate with educators.html
8. ⏳ Final polish and optimization

---

**Design Status**: ✅ COMPLETE  
**Implementation Status**: 🔄 STARTING NOW  
**Target**: Professional, Interactive, Educational

