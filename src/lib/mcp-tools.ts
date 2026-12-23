import type { McpToolDef } from '@mf/core/mcp';
import {
  calculateDehumidifierSize,
  calculateCadrRoomSize,
  calculatePowerCost,
  convertDehumidifierRating,
  type DampnessLevel,
} from './sizing-engine';

export const SITE_MCP_QUERIES: string[] = [
  'dehumidifier size calculator DOE 2019 pints per day',
  'dehumidifier size chart liters per day pre-2019 conversion',
  'dehumidifier electricity cost calculator kWh monthly bill',
  'DOE 2019 pint to pre-2019 pint and liters per day converter',
  'CADR air purifier room size calculator CFM and m3/h',
  'basement dehumidifier below 65F frost limit desiccant vs compressor',
];

export const SITE_MCP_TOOLS: McpToolDef[] = [
  {
    name: 'calculate_dehumidifier_size',
    description:
      'Calculate recommended DOE 2019 dehumidifier capacity (pints/day & liters/day), pre-2019 legacy pint equivalent, 1.5-gal tank fill interval, low-temperature frost alert (<65°F / <50°F), and monthly energy cost.',
    inputSchema: {
      type: 'object',
      properties: {
        areaSqFt: { type: 'number', description: 'Room floor area in square feet (50 to 20000).' },
        dampness: {
          type: 'string',
          enum: ['moderately_damp', 'very_damp', 'wet', 'extremely_wet'],
          description: 'Moisture severity level.',
        },
        ceilingFt: { type: 'number', description: 'Ceiling height in feet (default 8).' },
        ambientTempF: { type: 'number', description: 'Typical room temperature in Fahrenheit (default 68).' },
        electricityRateUsd: { type: 'number', description: 'Electricity cost in USD/kWh (default 0.16).' },
      },
      required: ['areaSqFt', 'dampness'],
    },
    handler: async (args: Record<string, unknown>) => {
      return calculateDehumidifierSize({
        areaSqFt: Number(args.areaSqFt),
        dampness: String(args.dampness || 'very_damp') as DampnessLevel,
        ceilingFt: args.ceilingFt !== undefined ? Number(args.ceilingFt) : 8,
        ambientTempF: args.ambientTempF !== undefined ? Number(args.ambientTempF) : 68,
        electricityRateUsd: args.electricityRateUsd !== undefined ? Number(args.electricityRateUsd) : 0.16,
      });
    },
  },
  {
    name: 'calculate_dehumidifier_power_cost',
    description:
      'Calculate daily kWh, monthly electricity cost, and humid-season operating bill for a residential or crawlspace dehumidifier by wattage, daily runtime hours, and local $/kWh rate.',
    inputSchema: {
      type: 'object',
      properties: {
        watts: { type: 'number', description: 'Power draw in Watts (e.g. 280 for 22-pt, 425 for 35-pt, 550 for 50-pt).' },
        dailyHours: { type: 'number', description: 'Compressor runtime hours per day (1 to 24, default 12).' },
        rateUsd: { type: 'number', description: 'Utility electricity rate in USD per kWh (default 0.16).' },
        daysPerMonth: { type: 'number', description: 'Days per billing month (default 30).' },
        seasonMonths: { type: 'number', description: 'Humid season duration in months (default 6).' },
      },
      required: ['watts'],
    },
    handler: async (args: Record<string, unknown>) => {
      return calculatePowerCost({
        watts: Number(args.watts),
        dailyHours: args.dailyHours !== undefined ? Number(args.dailyHours) : 12,
        rateUsd: args.rateUsd !== undefined ? Number(args.rateUsd) : 0.16,
        daysPerMonth: args.daysPerMonth !== undefined ? Number(args.daysPerMonth) : 30,
        seasonMonths: args.seasonMonths !== undefined ? Number(args.seasonMonths) : 6,
      });
    },
  },
  {
    name: 'convert_dehumidifier_rating',
    description:
      'Convert between DOE 2019 US pints/day (65°F/60% RH), legacy pre-2019 US pints/day (80°F/60% RH), and metric liters/day, returning the closest modern ENERGY STAR retail tier.',
    inputSchema: {
      type: 'object',
      properties: {
        value: { type: 'number', description: 'Numeric capacity rating to convert (e.g. 70, 50, 35, 20).' },
        from: {
          type: 'string',
          enum: ['doe2019', 'pre2019', 'liters'],
          description: 'Input rating standard.',
        },
      },
      required: ['value', 'from'],
    },
    handler: async (args: Record<string, unknown>) => {
      return convertDehumidifierRating({
        value: Number(args.value),
        from: String(args.from || 'pre2019') as 'doe2019' | 'pre2019' | 'liters',
      });
    },
  },
  {
    name: 'calculate_cadr_room_size',
    description:
      'Calculate required AHAM CADR airflow (CFM and m3/h) for an air purifier based on room floor area, ceiling height, and target air changes per hour (ACH, default 4.8 AHAM standard).',
    inputSchema: {
      type: 'object',
      properties: {
        areaSqFt: { type: 'number', description: 'Room floor area in square feet (40 to 10000).' },
        ceilingFt: { type: 'number', description: 'Ceiling height in feet (default 8).' },
        targetAch: { type: 'number', description: 'Target air changes per hour (default 4.8; use 5.0 for wildfire smoke).' },
      },
      required: ['areaSqFt'],
    },
    handler: async (args: Record<string, unknown>) => {
      return calculateCadrRoomSize({
        areaSqFt: Number(args.areaSqFt),
        ceilingFt: args.ceilingFt !== undefined ? Number(args.ceilingFt) : 8,
        targetAch: args.targetAch !== undefined ? Number(args.targetAch) : 4.8,
      });
    },
  },
];
