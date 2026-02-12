// Histogram Chart for Charges Distribution
function createHistogram(data, containerId = '#histogram-chart') {
    const container = d3.select(containerId);
    container.selectAll('*').remove();
    
    const margin = { top: 20, right: 30, bottom: 60, left: 80 };
    const width = container.node().getBoundingClientRect().width - margin.left - margin.right;
    const height = 400 - margin.top - margin.bottom;
    
    const svg = container.append('svg')
        .attr('width', width + margin.left + margin.right)
        .attr('height', height + margin.top + margin.bottom)
        .append('g')
        .attr('transform', `translate(${margin.left},${margin.top})`);
    
    // Create bins
    const charges = data.map(d => d.charges);
    const x = d3.scaleLinear()
        .domain([0, d3.max(charges)])
        .range([0, width]);
    
    const histogram = d3.histogram()
        .domain(x.domain())
        .thresholds(x.ticks(20));
    
    const bins = histogram(charges);
    
    // Y scale
    const y = d3.scaleLinear()
        .domain([0, d3.max(bins, d => d.length)])
        .range([height, 0]);
    
    // Color scale
    const colorScale = d3.scaleSequential()
        .domain([0, d3.max(bins, d => d.length)])
        .interpolator(d3.interpolateBlues);
    
    // Add X axis
    svg.append('g')
        .attr('class', 'axis')
        .attr('transform', `translate(0,${height})`)
        .call(d3.axisBottom(x).tickFormat(d => `$${(d/1000).toFixed(0)}k`))
        .selectAll('text')
        .attr('transform', 'rotate(-45)')
        .style('text-anchor', 'end');
    
    // Add Y axis
    svg.append('g')
        .attr('class', 'axis')
        .call(d3.axisLeft(y));
    
    // Add X axis label
    svg.append('text')
        .attr('class', 'axis-label')
        .attr('x', width / 2)
        .attr('y', height + 50)
        .attr('text-anchor', 'middle')
        .text('Medical Charges');
    
    // Add Y axis label
    svg.append('text')
        .attr('class', 'axis-label')
        .attr('transform', 'rotate(-90)')
        .attr('x', -height / 2)
        .attr('y', -60)
        .attr('text-anchor', 'middle')
        .text('Frequency');
    
    // Tooltip
    const tooltip = d3.select('#tooltip');
    
    // Add bars
    const bars = svg.selectAll('.bar')
        .data(bins)
        .enter()
        .append('rect')
        .attr('class', 'bar')
        .attr('x', d => x(d.x0) + 1)
        .attr('width', d => Math.max(0, x(d.x1) - x(d.x0) - 2))
        .attr('y', height)
        .attr('height', 0)
        .attr('fill', d => colorScale(d.length))
        .on('mouseover', function(event, d) {
            tooltip.classed('show', true)
                .html(`
                    <strong>Range:</strong> $${d.x0.toFixed(0)} - $${d.x1.toFixed(0)}<br>
                    <strong>Count:</strong> ${d.length} patients
                `)
                .style('left', (event.pageX + 10) + 'px')
                .style('top', (event.pageY - 10) + 'px');
            
            d3.select(this).style('opacity', 0.7);
        })
        .on('mouseout', function() {
            tooltip.classed('show', false);
            d3.select(this).style('opacity', 1);
        });
    
    // Animate bars
    anime({
        targets: bars.nodes(),
        delay: anime.stagger(30),
        duration: 1000,
        easing: 'easeOutElastic(1, .6)',
        complete: function(anim) {
            bars.each(function(d) {
                d3.select(this)
                    .attr('y', y(d.length))
                    .attr('height', height - y(d.length));
            });
        }
    });
    
    bars.each(function(d, i) {
        anime({
            targets: this,
            y: y(d.length),
            height: height - y(d.length),
            duration: 1000,
            delay: i * 30,
            easing: 'easeOutElastic(1, .6)'
        });
    });
}

window.createHistogram = createHistogram;
